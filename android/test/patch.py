"""시험용 판 만들기: 마이크 대신 앱 폴더의 소리 파일(a.raw)을 듣고, 웹 화면을 밖에서 들여다볼 수 있게 한다. 배포하지 않는다."""
import sys
d=sys.argv[1]+'/src/io/github/kwonyujin119/map/'
def sub(f,*rs):
    s=open(d+f).read()
    for a,b in rs:
        assert a in s,a
        s=s.replace(a,b,1)
    open(d+f,'w').write(s)
sub('EarService.java',("float s = ear.push(buf);",'''java.io.File tf = new java.io.File(getFilesDir(), "go"); if (tf.exists()) { try (java.io.RandomAccessFile q = new java.io.RandomAccessFile(new java.io.File(getFilesDir(), "a.raw"), "r")) { byte[] by = new byte[2560]; q.seek(tp); int n = q.read(by); tp += 2560; if (n < 2560) { tf.delete(); tp = 0; } else java.nio.ByteBuffer.wrap(by).order(java.nio.ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(buf); } catch (Exception e) { android.util.Log.e("MAPT", "x", e); } }
            long t0 = System.nanoTime(); float s = ear.push(buf); if (rec0 < 500) { rec0++; try (java.io.FileOutputStream o = new java.io.FileOutputStream(new java.io.File(getFilesDir(), "mic.raw"), true)) { java.nio.ByteBuffer bb = java.nio.ByteBuffer.allocate(2560).order(java.nio.ByteOrder.LITTLE_ENDIAN); bb.asShortBuffer().put(buf); o.write(bb.array()); } catch (Exception e) { } } if (s > .5) android.util.Log.i("MAPT", "score " + s + " ms " + (System.nanoTime() - t0) / 1e6);'''),
 ("private Thread th;","private Thread th; int tp, rec0;"),("private void call() {",'private void call() { android.util.Log.i("MAPT", "CALL");'))
sub('MainActivity.java',("web = new WebView(this);","WebView.setWebContentsDebuggingEnabled(true); web = new WebView(this);"))
