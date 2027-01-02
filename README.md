# 이룸 IROOM

이룸(함께 이루는 방) 사이트의 화면 파일입니다. 글, 사진, 회원 정보는 이 저장소에 없고 Firebase에 있습니다.

- 사이트: https://klpboss100.github.io/myinfo/
- `index.html`: 화면과 기능, `config.js`: 이름과 Firebase 연결 정보, `lib/`: 글꼴, 로고, Firebase 도구
- `dev/`: 시험용 파일

`list/`는 로그인 없이 쓰는 이룸 리스트입니다. `index.html`이나 `dev/list.html`을 고친 뒤 `node dev/build-list.js`로 다시 만들고 `node dev/list-test.js`로 시험합니다. 적은 내용은 쓰는 사람의 기기에만 저장됩니다.
