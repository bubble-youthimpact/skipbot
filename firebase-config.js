/*
 * SkipBot 제보 → Firebase 연결 설정
 *
 * Firebase 콘솔 → 프로젝트 설정(톱니바퀴) → 일반 → 내 앱 → 웹 앱(</>) → "SDK 설정 및 구성"의
 * firebaseConfig 값을 아래에 그대로 붙여 넣으세요. 이 값들은 공개되어도 괜찮은 웹용 값이에요
 * (보안은 Firestore 규칙이 담당합니다).
 *
 * 비워 두면(apiKey가 "") 제보는 지금처럼 이메일(FormSubmit)로 갑니다.
 */
window.SKIPBOT_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};
