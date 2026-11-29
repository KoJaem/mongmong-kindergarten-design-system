import { createGlobalTheme } from '@vanilla-extract/css';

import { themeLayer, vars } from './contract.css';
import { mapVars } from './utils';

// 토큰 값은 글꼴 이름(MonaS12) 하나뿐이라, 글꼴이 없거나 글자가 빠졌을 때 쓸 시스템 글꼴을 덧붙인다.
// MonaS12 파일은 앱이 @font-face로 불러온다
const FONT_FAMILY = "MonaS12, -apple-system, BlinkMacSystemFont, 'Malgun Gothic', system-ui, sans-serif";

const sharedTheme = {
  '@layer': themeLayer,
  spacing: mapVars(vars.spacing),
  typography: {
    ...mapVars(vars.typography),
    fontFamily: FONT_FAMILY,
  },
  radius: mapVars(vars.radius),
};

createGlobalTheme(':root', vars, { ...sharedTheme, color: mapVars(vars.color) });
createGlobalTheme('[data-theme="dark"]', vars, { ...sharedTheme, color: mapVars(vars.color) });
