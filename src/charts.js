// F 폴더에서 쓰는 차트만 골라 묶는다(전체 판 1.12MB → 약 절반). 새 차트 종류를 쓰면 여기에 더하고 다시 묶는다(README 참고)
import * as core from "echarts/core";
import { BarChart, LineChart, HeatmapChart, ScatterChart } from "echarts/charts";
import { GridComponent, TooltipComponent, LegendComponent, LegendScrollComponent, VisualMapContinuousComponent } from "echarts/components";
import { LabelLayout } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";
core.use([BarChart, LineChart, HeatmapChart, ScatterChart, GridComponent, TooltipComponent, LegendComponent, LegendScrollComponent, VisualMapContinuousComponent, LabelLayout, CanvasRenderer]);
window.echarts = core;
