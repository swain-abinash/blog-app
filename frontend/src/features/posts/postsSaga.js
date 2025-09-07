import { call, put, takeLatest } from "redux-saga/effects";
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  createPostRequest,
  createPostSuccess,
  createPostFailure,
  deletePostRequest,
  deletePostSuccess,
  deletePostFailure,
} from "./postsSlice";

import apiService from "../../api/apiService";

// Fetch posts
function* fetchPostsSaga() {
  try {
    const response = yield call(apiService.fetchPosts);
    yield put(fetchPostsSuccess(response.data));
  } catch (error) {
    yield put(fetchPostsFailure(error.message));
  }
}

// Create post
function* createPostSaga(action) {
  try {
    const response = yield call(apiService.createPost, action.payload);
    yield put(createPostSuccess(response.data));
  } catch (error) {
    yield put(createPostFailure(error.message));
  }
}

// Delete post
function* deletePostSaga(action) {
  try {
    yield call(apiService.deletePost, action.payload); // payload = postId
    yield put(deletePostSuccess(action.payload));
  } catch (error) {
    yield put(deletePostFailure(error.message));
  }
}

export default function* postsSaga() {
  yield takeLatest(fetchPostsRequest.type, fetchPostsSaga);
  yield takeLatest(createPostRequest.type, createPostSaga);
  yield takeLatest(deletePostRequest.type, deletePostSaga);
}
