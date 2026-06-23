import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';

// 带类型的 hooks，组件里用它们替代原始的 useDispatch / useSelector。
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
