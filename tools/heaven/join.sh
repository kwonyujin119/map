#!/bin/bash
# 천상세계 영상 이음매: 구름 · 무지개는 40초마다 제자리로 오지 않는다. 끝난 뒤 1.5초를 더 찍어(film.js … 45 40) 영상 앞 45장에 겹쳐 넘긴다.
# 쓰는 법: join.sh <본편.mp4> <더 찍은 것.mp4> <둘째 구획이 시작하는 장 번호(ffprobe 로 본다)> <나올 파일.mp4>
set -e; W=$(mktemp -d); trap 'rm -r "$W"' EXIT; n=$3
ffmpeg -y -loglevel error -i "$2" -i "$1" -filter_complex "[0:v]setpts=N/30/TB[a];[1:v]trim=end_frame=$n,setpts=N/30/TB,split[b1][b2];[b1]trim=end_frame=45[b];[a][b]blend=all_expr='A+(B-A)*(0.5-0.5*cos(PI*(N+0.5)/45))'[h];[b2]trim=start_frame=45,setpts=PTS-STARTPTS[t];[h][t]concat=n=2,fps=30,format=yuv420p[o]" -map "[o]" -c:v libx264 -profile:v high -preset slow -crf 20 -maxrate 6000k -bufsize 12000k -aq-mode 3 -g 120 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -an "$W/a.mp4" </dev/null
ffmpeg -y -loglevel error -i "$1" -c copy -f segment -segment_times "$(python3 -c "print(($n-.5)/30)")" -reset_timestamps 1 "$W/s%d.mp4" </dev/null
printf 'file a.mp4\nfile s1.mp4\n' > "$W/l.txt"; ffmpeg -y -loglevel error -f concat -i "$W/l.txt" -c copy -movflags +faststart "$4" </dev/null
