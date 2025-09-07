import { call, put, takeLatest } from "redux-saga/effects";
import apiService from "../../api/apiService";
import {
  signupRequest, signupSuccess, signupFailure,
  loginRequest, loginSuccess, loginFailure, clearError,logoutRequest 
} from "./authSlice";

// Signup saga
function* signupSaga(action) {
  try {
    const response = yield call(apiService.signup, action.payload);
    yield put(signupSuccess(response.data.token));
  } catch (error) {
    yield put(signupFailure(error.response?.data?.error || error.message));
  }
}

// Login saga
function* loginSaga(action) {
  try {
    yield put(clearError());
    const response = yield call(apiService.login, action.payload);

    if (response.data.token) {
      yield put(loginSuccess(response.data.token));
    } else {
      // User not signed up yet
      yield put(loginFailure(response.data.message));
    }
  } catch (error) {
    yield put(loginFailure(error.response?.data?.error || error.message));
  }
}

function* logoutSaga() {
  try {
    yield call(apiService.logout); // optional
  } catch (error) {
    console.error(error);
  } finally {
    yield put(logout());
  }
}

export default function* authSaga() {
  yield takeLatest(signupRequest.type, signupSaga);
  yield takeLatest(loginRequest.type, loginSaga);
  yield takeLatest(logoutRequest.type, logoutSaga);
}
