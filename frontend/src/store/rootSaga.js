import { all } from "redux-saga/effects";
import postsSaga from "../features/posts/postsSaga";
import authSaga from "../features/auth/authSaga";

export default function* rootSaga() {
  yield all([postsSaga(), authSaga()]);
}
