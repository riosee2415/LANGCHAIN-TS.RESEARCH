# LANGCHAIN LLM 연구과제

TypeScript 기반의 LangChain 및 OpenAI LLM 연구 프로젝트입니다.

## 📋 프로젝트 개요

이 프로젝트는 LangChain과 OpenAI API를 활용한 대규모 언어 모델(LLM) 연구 및 실험을 위한 프로젝트입니다.

## 🛠️ 기술 스택

- **TypeScript** 5.9.3
- **Node.js**
- **OpenAI API** 6.1.0
- **dotenv** 17.2.3

## 📦 설치 방법

1. 저장소 클론 및 의존성 설치:

```bash
npm install
```

2. 환경 변수 설정:

```bash
cp env.sample .env
```

3. `.env` 파일에 OpenAI API 키를 입력:

```
OPENAI_API_KEY=your_api_key_here
```

## 🚀 사용 방법

### OpenAI Chat 실행

```bash
npx tsx OpenaAiChat.ts
```

## 📁 프로젝트 구조

```
LANGCHAIN-TS/
├── OpenaAiChat.ts      # OpenAI Chat API 연동 예제
├── package.json        # 프로젝트 의존성 관리
├── env.sample          # 환경 변수 샘플 파일
└── README.md           # 프로젝트 문서
```

## 🔑 환경 변수

- `OPENAI_API_KEY`: OpenAI API 인증 키

## 📝 주요 기능

### OpenaAiChat.ts

- OpenAI GPT-4o-mini 모델을 사용한 채팅 기능
- 시스템 프롬프트 및 사용자 메시지 처리
- 비동기 방식의 API 호출 구현

## 🔍 사용 예제

```typescript
const completion = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "system",
      content:
        "You are a helpful assistant that can answer questions and help with tasks.",
    },
    {
      role: "user",
      content: "ChatGPT와 대화할 때 주의할 점을 100자 미만으로 알려줘",
    },
  ],
});
```

## 📚 참고 자료

- [LangChain 공식 문서](https://js.langchain.com/)
- [OpenAI API 문서](https://platform.openai.com/docs/)
- [TypeScript 공식 문서](https://www.typescriptlang.org/)

## 📄 라이선스

ISC

---

**개발 시작일**: 2025년
