package io.github.kwonyujin119.map;

import java.io.DataInputStream;
import java.io.IOException;
import java.io.InputStream;

/** "후드"를 알아듣는 작은 신경망. 소리는 이 기기 안에서만 계산하고 저장하거나 보내지 않는다.
 *  입력: 16kHz 소리 1.1초 → 멜 40칸 × 108프레임 → 1차원 합성곱 5겹 → 0~1 점수. 학습: android/train (합성 음성). */
public final class HoodEar {
    public static final int RATE = 16000, WIN = 17600, HOP = 1280;
    private static final int FRAME = 400, STEP = 160, NFFT = 512, MEL = 40, FRAMES = (WIN - FRAME) / STEP + 1;
    private static final float QUIET = 40;      // 16비트 소리의 세기. 조용한 방의 잡음보다 크고 먼 말소리보다 작다
    private final float[] loud = new float[WIN / HOP + 1];
    private int at;
    private final float[][] fb = new float[MEL][];
    private final int[] fb0 = new int[MEL];
    private final float[] hann = new float[FRAME];
    private final int[][] shape;
    private final float[][] w, b;
    private final float[] fcW;
    private final float fcB;
    private final float[] ring = new float[WIN];
    private final float[][] mel = new float[FRAMES][];
    private final float[] re = new float[NFFT], im = new float[NFFT];

    public HoodEar(InputStream model) throws IOException {
        DataInputStream d = new DataInputStream(new java.io.BufferedInputStream(model));
        int n = d.readInt();
        shape = new int[n][]; w = new float[n][]; b = new float[n][];
        for (int i = 0; i < n; i++) {
            shape[i] = new int[]{d.readInt(), d.readInt(), d.readInt(), d.readInt()};
            w[i] = read(d, shape[i][0] * shape[i][1] * shape[i][2]); b[i] = read(d, shape[i][1]);
        }
        fcW = read(d, d.readInt()); fcB = d.readFloat(); d.close();
        for (int i = 0; i < FRAME; i++) hann[i] = (float) (.5 - .5 * Math.cos(2 * Math.PI * i / (FRAME - 1)));
        double lo = hz2mel(60), hi = hz2mel(7600); double[] p = new double[MEL + 2];
        for (int i = 0; i < p.length; i++) p[i] = 700 * (Math.pow(10, (lo + (hi - lo) * i / (MEL + 1)) / 2595) - 1) * NFFT / RATE;
        for (int m = 0; m < MEL; m++) {
            int a = (int) Math.ceil(p[m]), z = Math.min(NFFT / 2, (int) Math.floor(p[m + 2])); fb0[m] = a; fb[m] = new float[Math.max(0, z - a + 1)]; double s = 0;
            for (int k = a; k <= z; k++) { double v = Math.max(0, Math.min((k - p[m]) / (p[m + 1] - p[m]), (p[m + 2] - k) / (p[m + 2] - p[m + 1]))); fb[m][k - a] = (float) v; s += v; }
            for (int k = 0; k < fb[m].length; k++) fb[m][k] /= (float) (s + 1e-9);
        }
        for (int i = 0; i < FRAMES; i++) mel[i] = frame(0);
    }
    private static float[] read(DataInputStream d, int n) throws IOException { float[] r = new float[n]; for (int i = 0; i < n; i++) r[i] = d.readFloat(); return r; }
    private static double hz2mel(double f) { return 2595 * Math.log10(1 + f / 700); }

    /** 새 소리 HOP(80ms) 만큼을 넣고 지금 점수를 돌려준다. */
    public float push(short[] pcm) {
        System.arraycopy(ring, HOP, ring, 0, WIN - HOP);
        double e = 0; for (int i = 0; i < HOP; i++) { ring[WIN - HOP + i] = pcm[i] / 32768f; e += (double) pcm[i] * pcm[i]; }
        loud[at = (at + 1) % loud.length] = (float) Math.sqrt(e / HOP);
        int nw = HOP / STEP; System.arraycopy(mel, nw, mel, 0, FRAMES - nw);
        for (int i = FRAMES - nw; i < FRAMES; i++) mel[i] = frame(i * STEP);
        float top = 0; for (float v : loud) if (v > top) top = v;
        return top < QUIET ? 0 : score();      // 거의 아무 소리도 없으면 계산하지 않는다(헛들음 방지, 배터리 절약)
    }
    private float[] frame(int at) {
        java.util.Arrays.fill(re, 0); java.util.Arrays.fill(im, 0);
        for (int i = 0; i < FRAME; i++) re[i] = ring[at + i] * hann[i];
        fft(); float[] o = new float[MEL];
        for (int m = 0; m < MEL; m++) { float s = 0; for (int k = 0; k < fb[m].length; k++) { int q = fb0[m] + k; s += fb[m][k] * (re[q] * re[q] + im[q] * im[q]); } o[m] = (float) Math.log(s + 1e-5f); }
        return o;
    }
    private void fft() {
        int n = NFFT;
        for (int i = 1, j = 0; i < n; i++) { int bit = n >> 1; for (; (j & bit) != 0; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { float t = re[i]; re[i] = re[j]; re[j] = t; } }
        for (int len = 2; len <= n; len <<= 1) {
            for (int k = 0; k < len / 2; k++) {
                float c = (float) Math.cos(-2 * Math.PI * k / len), s = (float) Math.sin(-2 * Math.PI * k / len);
                for (int i = k; i < n; i += len) { int j = i + len / 2; float a = re[j] * c - im[j] * s, d = re[j] * s + im[j] * c; re[j] = re[i] - a; im[j] = im[i] - d; re[i] += a; im[i] += d; }
            }
        }
    }
    private float score() {
        float mean = 0; for (float[] f : mel) for (float v : f) mean += v; mean /= FRAMES * MEL;
        int t = FRAMES; float[] x = new float[MEL * t];
        for (int c = 0; c < MEL; c++) for (int i = 0; i < t; i++) x[c * t + i] = mel[i][c] - mean;
        for (int l = 0; l < shape.length; l++) {
            int in = shape[l][0], out = shape[l][1], k = shape[l][2], st = shape[l][3], nt = (t - k) / st + 1; float[] y = new float[out * nt];
            for (int o = 0; o < out; o++) for (int i = 0; i < nt; i++) {
                float s = b[l][o]; int wi = o * in * k;
                for (int c = 0; c < in; c++) { int xi = c * t + i * st; for (int q = 0; q < k; q++) s += w[l][wi++] * x[xi + q]; }
                y[o * nt + i] = s > 0 ? s : 0;
            }
            x = y; t = nt;
        }
        int ch = shape[shape.length - 1][1]; float s = fcB;
        for (int c = 0; c < ch; c++) { float a = 0, m = 0; for (int i = 0; i < t; i++) { float v = x[c * t + i]; a += v; if (v > m) m = v; } s += fcW[c] * a / t + fcW[ch + c] * m; }
        return (float) (1 / (1 + Math.exp(-s)));
    }
}
