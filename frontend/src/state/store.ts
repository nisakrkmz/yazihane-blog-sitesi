
import { applyMiddleware, combineReducers, createStore } from 'redux'
import thunk from 'redux-thunk'

// Temel store kurulumunu hazır tutalım; reducer'lar eklendikçe combineReducers'a eklenebilir.
const rootReducer = combineReducers({})

export type RootState = ReturnType<typeof rootReducer>

export const store = createStore(rootReducer, applyMiddleware(thunk))

export default store
