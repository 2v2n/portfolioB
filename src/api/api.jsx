// axiox는 HTTP 요청을 보내기 위한 라이브러리입니다
import axios from 'axios';

// axiox 인스턴트 생성: 기본 설정을 정의함
const api = axios.create ({
  //  API 요청의 기본 URL 설정 > 백엔드 주소 ( 포트 번호 포함 )
  baseURL: 'http://localhost:5000/api', // 백엔드 주소 (필요 시 변경)
  
  // 모든 요청에 공통으로 포함될 헤더 설정
  headers: {
    'content-type': 'application/json', // JSON 데이터를 주고받겠다는 뜻
  },
});

// api 인스턴트를 외부에서도 쓸 수 있게 export
export default api