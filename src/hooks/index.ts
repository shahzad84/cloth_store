import { useDispatch, useSelector } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'

// Use throughout the app instead of plain `useDispatch`
export const useAppDispatch = () => useDispatch<AppDispatch>()

// Use throughout the app instead of plain `useSelector`
export const useAppSelector = useSelector as <T>(selector: (state: RootState) => T) => T
