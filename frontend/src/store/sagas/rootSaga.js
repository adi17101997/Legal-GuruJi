import { all, fork } from 'redux-saga/effects';
import authSaga from './authSaga';
import founderSaga from './founderSaga';
import advocateSaga from './advocateSaga';
import lawyerSaga from './lawyerSaga';
import categorySaga from './categorySaga';
import lawSaga from './lawSaga';
import articleSaga from './articleSaga';
import searchSaga from './searchSaga';
import settingsSaga from './settingsSaga';
import legalRequestSaga from './legalRequestSaga';
import caseSaga from './caseSaga';
import appointmentSaga from './appointmentSaga';
import documentSaga from './documentSaga';
import adminSaga from './adminSaga';

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(founderSaga),
    fork(advocateSaga),
    fork(lawyerSaga),
    fork(categorySaga),
    fork(lawSaga),
    fork(articleSaga),
    fork(searchSaga),
    fork(settingsSaga),
    fork(legalRequestSaga),
    fork(caseSaga),
    fork(appointmentSaga),
    fork(documentSaga),
    fork(adminSaga),
  ]);
}
