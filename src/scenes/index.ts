import {SceneDef} from './common';
import {RK} from './rk';
import {ACT_A} from './rkA';
import {ACT_B} from './rkB';
import {ACT_C} from './rkC';
import {ACT_D} from './rkD';
import {ACT_E} from './rkE';
export const SCENES: SceneDef[] = [...RK, ...ACT_A, ...ACT_B, ...ACT_C, ...ACT_D, ...ACT_E];
