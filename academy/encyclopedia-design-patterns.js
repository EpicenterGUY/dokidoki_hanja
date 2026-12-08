/* EDU023 software design, chapters 141–150 */
(globalThis.AcademyEncyclopediaRows ||= []).push(...[
  [
    141,
    "SOLID: 단일 책임과 변경 이유",
    "한 파일에 모든 게임 기능을 넣지 않는 이유",
    "단일 책임 원칙(SRP)은 단순히 함수의 줄 수를 줄이라는 뜻이 아니다. 서로 다른 이유로 변경되는 책임을 구분하라는 원칙이다. 전투 계산과 화면 출력은 서로 다른 요구로 변경되므로 분리하면 검사가 쉬워진다. 분리의 기준은 실제 변경 요구와 경계다.",
    "function damage(hp,amount){return Math.max(0,hp-amount);}\nfunction label(hp){return 'HP '+hp;}\nconst hp=damage(100,30);\nconsole.log(label(hp));",
    "JavaScript · 교육 모형",
    "damage는 수치 규칙만, label은 표시 형식만 담당한다. 출력은 HP 70이다. UI 문구를 수정해도 피해 계산을 변경할 필요가 없다.",
    "모든 한 줄 코드를 개별 모듈로 만들 필요는 없다. 지나친 분할은 탐색 비용을 높인다.",
    "HP 대신 체력이라는 문구를 쓰려면 어디를 바꾸는가?",
    "label만 바꾸면 된다.",
    [
      [
        "SOLID",
        "객체지향 설계의 다섯 가지 원칙을 묶은 이름",
        "SRP, OCP, LSP, ISP, DIP"
      ],
      [
        "SRP",
        "서로 다른 변경 이유를 구분하는 단일 책임 원칙",
        "전투 계산과 화면 표시 분리"
      ],
      [
        "응집도 (cohesion)",
        "한 모듈의 요소들이 같은 책임에 집중하는 정도",
        "피해 규칙을 한 모듈에 모음"
      ],
      [
        "책임 경계",
        "어느 부분이 어떤 동작과 변경을 맡는지 정한 범위",
        "렌더러는 화면 표시 담당"
      ]
    ]
  ],
  [
    142,
    "SOLID: 개방 폐쇄와 치환",
    "기존 규칙을 보존하며 기능을 확장하기",
    "개방 폐쇄 원칙(OCP)은 확장 가능하면서 기존 코드를 불필요하게 수정하지 않는 구조를 지향한다. 리스코프 치환 원칙(LSP)은 대체 구현이 호출자가 기대하는 계약을 지켜야 한다는 원칙이다. 예를 들어 피해 방식마다 계산식은 달라도 반환값이 유효한 피해량이라는 약속은 유지해야 한다.",
    "const normal=d=>d;\nconst armor=d=>Math.max(0,d-10);\nfunction apply(hp,d,rule){return Math.max(0,hp-rule(d));}\nconsole.log(apply(100,30,normal),apply(100,30,armor));",
    "JavaScript · 교육 모형",
    "기본 피해는 30, 방어 규칙은 20이므로 체력은 각각 70, 80이다. apply는 규칙 함수를 전달받아 실행한다. 이 인터페이스의 계약은 비음수 유한 피해량을 반환하는 것이다.",
    "아직 필요하지 않은 모든 기능을 확장점으로 만들지 않는다. 대체 규칙이 음수나 NaN을 반환할 경우 별도 검증이 필요하다.",
    "피해량 30에 절반 피해 규칙을 적용하면?",
    "85 HP다.",
    [
      [
        "OCP",
        "변경을 최소화하면서 확장을 가능하게 하는 설계 원칙",
        "피해 규칙 함수 추가"
      ],
      [
        "LSP",
        "대체 구현이 기존 계약을 지켜야 한다는 원칙",
        "규칙 함수 반환 범위 유지"
      ],
      [
        "확장점 (extension point)",
        "새 동작을 연결하도록 마련한 인터페이스",
        "rule 매개변수"
      ],
      [
        "사전조건·사후조건",
        "호출 전 요구되는 조건과 호출 후 보장해야 할 조건",
        "비음수 입력과 반환"
      ]
    ]
  ],
  [
    143,
    "SOLID: 인터페이스 분리와 의존 역전",
    "호출자가 필요한 기능에만 의존하기",
    "인터페이스 분리 원칙(ISP)은 사용하지 않는 기능까지 강제로 의존하지 않게 하는 설계 원칙이다. 의존 역전 원칙(DIP)은 상위 정책과 세부 구현이 추상화에 의존하게 하는 원칙이다. 의존성 주입은 필요한 구현을 외부에서 전달하는 방법 중 하나다.",
    "function saveScore(score,store){store.write(score);}\nconst memory={values:[],write(v){this.values.push(v);}};\nsaveScore(42,memory);\nconsole.log(memory.values[0]);",
    "JavaScript · 교육 모형",
    "saveScore는 write 기능만 요구한다. 테스트에서는 메모리 저장소를 사용해 42가 기록되는지 검사한다. 실제 데이터베이스 저장소는 비동기 처리와 오류 계약까지 맞춰야 한다.",
    "동기 저장 구현을 비동기 DB로 바꾸면서 반환 계약을 무시하면 문제가 생긴다. 주입 자체가 설계 품질을 보장하지 않는다.",
    "테스트에서 실제 DB 대신 무엇을 전달할 수 있는가?",
    "write 계약을 만족하는 테스트용 저장소다.",
    [
      [
        "ISP",
        "사용하지 않는 인터페이스 기능에 의존하지 않게 하는 원칙",
        "write만 요구"
      ],
      [
        "DIP",
        "상위 정책과 세부 구현을 추상화에 의존하도록 하는 원칙",
        "저장소 계약"
      ],
      [
        "의존성 주입 (DI)",
        "의존하는 구현을 외부에서 전달하는 방법",
        "saveScore(score,store)"
      ],
      [
        "테스트 더블 (test double)",
        "테스트에서 실제 의존성을 대신하는 객체의 총칭",
        "메모리 저장소"
      ]
    ]
  ],
  [
    144,
    "전략 패턴과 팩토리",
    "공통 규칙과 캐릭터별 동작을 구분하기",
    "전략 패턴은 알고리즘을 교체 가능한 객체나 함수로 표현한다. 팩토리는 객체 생성 절차를 캡슐화하는 접근이다. 캐릭터 70명의 공통 생성 규칙과 개별 공격 방식에 이런 구조를 적용할 수 있다.",
    "const attacks={melee:d=>d,ranged:d=>d*0.8};\nfunction spawn(kind){\n  if(!Object.hasOwn(attacks,kind))throw Error('unknown');\n  return {hp:100,attack:attacks[kind]};\n}\nconsole.log(spawn('ranged').attack(50));",
    "JavaScript · 교육 모형",
    "spawn이 공통 상태와 선택한 전략을 결합한다. ranged 공격은 50에 0.8을 곱해 40을 반환한다. Object.hasOwn은 등록된 자체 속성인지 확인한다.",
    "객체 생성 함수가 거대한 조건문이 되지 않도록 데이터와 고유 행동을 구분한다. 지원하지 않는 종류를 조용히 기본값으로 처리하지 않는다.",
    "melee 전략으로 50을 전달하면?",
    "50이다.",
    [
      [
        "전략 패턴 (strategy)",
        "알고리즘을 교체 가능한 구현으로 분리하는 패턴",
        "공격 규칙 함수"
      ],
      [
        "팩토리 (factory)",
        "객체 생성 책임을 별도로 캡슐화한 구조",
        "spawn(kind)"
      ],
      [
        "레지스트리 (registry)",
        "이름이나 ID로 기능을 등록하고 찾는 구조",
        "attacks 객체"
      ],
      [
        "Object.hasOwn",
        "객체에 직접 정의된 속성이 있는지 검사하는 함수",
        "Object.hasOwn(attacks,kind)"
      ]
    ]
  ],
  [
    145,
    "옵저버와 이벤트 버스",
    "상태 변화와 UI 반응을 느슨하게 연결하기",
    "옵저버는 상태 변화에 관심 있는 구독자에게 알림을 전달하는 설계 방식이다. 이벤트 버스는 이벤트 발행과 구독을 중앙 인터페이스로 연결한다. 공격 성공 시 효과음, HUD, 로그가 각각 반응할 수 있지만 이벤트의 순서와 오류 처리 규칙이 필요하다.",
    "const listeners=new Set();\nconst subscribe=fn=>{listeners.add(fn);return ()=>listeners.delete(fn);};\nconst emit=hp=>{for(const fn of [...listeners])fn(hp);};\nconst off=subscribe(hp=>console.log('HP '+hp));\nemit(70);off();emit(50);",
    "JavaScript · 교육 모형",
    "구독 시 해제 함수를 돌려준다. 첫 emit에서 HP 70을 출력하고 해제 후 두 번째 emit은 아무것도 출력하지 않는다. 목록을 복사해 현재 발행 중 구독 목록 변경의 영향을 줄인다.",
    "구독 해제를 잊으면 화면 전환 후 중복 이벤트나 메모리 누수가 생길 수 있다. 이 예제는 동기 이벤트이며 구독자 예외를 격리하지 않는다.",
    "off 호출을 제거하면 무엇이 출력되는가?",
    "HP 70과 HP 50이 모두 출력된다.",
    [
      [
        "옵저버 패턴 (observer)",
        "상태 변화나 이벤트를 구독자에게 알리는 패턴",
        "HP 변경 알림"
      ],
      [
        "이벤트 버스",
        "발행자와 구독자를 연결하는 이벤트 전달 구조",
        "combat:hit"
      ],
      [
        "구독 (subscription)",
        "특정 이벤트의 알림을 받을 함수를 등록하는 작업",
        "subscribe(fn)"
      ],
      [
        "구독 해제 (unsubscribe)",
        "등록된 구독을 제거하는 작업",
        "off()"
      ]
    ]
  ],
  [
    146,
    "어댑터·파사드와 경계 설계",
    "외부 도구의 변경을 내부 전역에 퍼뜨리지 않기",
    "어댑터는 서로 다른 인터페이스를 맞추고 파사드는 복잡한 하위 시스템에 단순한 사용 경로를 제공한다. 오디오 도구나 저장소 구현이 바뀌어도 게임 로직의 호출 형태를 유지하는 데 유용하다.",
    "const legacy={playSound:id=>'play:'+id};\nconst audio={play:name=>legacy.playSound(name)};\nfunction onHit(a){return a.play('hit');}\nconsole.log(onHit(audio));",
    "JavaScript · 교육 모형",
    "audio 어댑터가 play라는 계약을 기존 playSound 호출로 변환한다. onHit는 기존 구현의 이름을 알 필요가 없다. 결과는 play:hit이다.",
    "이름만 바꾸는 어댑터로는 비동기나 예외 정책의 차이를 해결하지 못할 수 있다. 계약의 의미까지 검토한다.",
    "새 오디오 구현이 trigger(name)을 제공하면 어디를 수정하는가?",
    "audio 어댑터의 구현을 바꾼다.",
    [
      [
        "어댑터 패턴 (adapter)",
        "다른 인터페이스를 기대하는 호출 형태로 변환하는 패턴",
        "play → playSound"
      ],
      [
        "파사드 패턴 (facade)",
        "복잡한 하위 시스템을 단순한 인터페이스로 제공하는 패턴",
        "startMatch()"
      ],
      [
        "추상화 경계",
        "내부 상세 구현과 공개 계약을 구분한 경계",
        "audio.play"
      ],
      [
        "외부 의존성",
        "프로젝트 외부 라이브러리나 서비스에 대한 의존",
        "오디오 SDK"
      ]
    ]
  ],
  [
    147,
    "상태 머신과 명령 패턴",
    "조작을 상태 전이와 명령으로 표현하기",
    "상태 머신은 허용 상태와 전이를 명시해 불가능한 동작을 줄인다. 명령 패턴은 요청을 독립된 객체 등으로 표현해 기록, 전달, 실행을 분리한다. 리플레이는 입력과 상태 갱신의 결정성 등 별도 조건이 필요하다.",
    "const transitions={idle:{attack:'attacking'},attacking:{finish:'idle'}};\nfunction next(state,event){return transitions[state]?.[event]??state;}\nconsole.log(next('idle','attack'));\nconsole.log(next('attacking','attack'));",
    "JavaScript · 교육 모형",
    "idle에서는 attack이 attacking으로 전환된다. attacking에서 다시 attack은 정의되지 않아 상태를 그대로 유지한다. 전이표가 허용 행동을 결정한다.",
    "상태 수가 늘면서 조합이 폭발하면 계층 상태나 독립 상태를 검토한다. 전이하지 않은 사건을 언제 기록하거나 거부할지 명시한다.",
    "next('attacking','finish')는?",
    "idle.",
    [
      [
        "명령 패턴 (command)",
        "요청을 독립적인 명령 객체 등으로 표현하는 패턴",
        "{type:'attack',tick:42}"
      ],
      [
        "전이표 (transition table)",
        "현재 상태와 사건에 따른 다음 상태 규칙",
        "idle → attacking"
      ],
      [
        "계층 상태 머신",
        "상위 상태와 하위 상태를 조직하는 상태 머신",
        "전투 상태 안의 공격·회피"
      ],
      [
        "리플레이 (replay)",
        "기록된 입력이나 상태를 이용해 진행을 재현하는 기능",
        "입력 시퀀스 재생"
      ]
    ]
  ],
  [
    148,
    "계층형 아키텍처와 도메인 모델",
    "UI, 규칙, 저장소의 역할 분리",
    "계층형 아키텍처는 표시, 사용 사례, 도메인 규칙, 데이터 접근 등의 책임을 분리한다. 도메인은 프로그램이 해결하는 문제 영역이며 도메인 모델은 해당 규칙과 상태를 표현한다. 작은 프로젝트에서는 단순한 함수와 데이터만으로도 경계를 지킬 수 있다.",
    "function award(score,win){return score+(win?10:0);}\nfunction finishMatch(state,repo){\n  const score=award(state.score,state.win);\n  repo.save(score);return score;\n}\nconst repo={save:v=>console.log('saved '+v)};\nfinishMatch({score:20,win:true},repo);",
    "JavaScript · 교육 모형",
    "award는 게임 규칙, finishMatch는 사용 사례의 흐름, repo는 저장 책임을 표현한다. 결과는 saved 30이다. 교육용 저장소는 동기 구현이며 실제 서버는 저장 실패도 처리해야 한다.",
    "모든 프로젝트에 무거운 계층이나 복잡한 프레임워크가 필요한 것은 아니다. 도메인 규칙을 화면 이벤트와 DB 쿼리에 복제하지 않는다.",
    "승리 보상을 15로 바꾸려면?",
    "award 규칙을 수정한다.",
    [
      [
        "도메인 (domain)",
        "프로그램이 해결하려는 문제 영역",
        "게임 점수와 승패 규칙"
      ],
      [
        "사용 사례 (use case)",
        "사용자 목적을 달성하는 애플리케이션 흐름",
        "경기 종료 처리"
      ],
      [
        "저장소 패턴 (repository)",
        "도메인 관점의 데이터 접근을 추상화하는 패턴",
        "repo.save"
      ],
      [
        "계층형 아키텍처",
        "책임에 따라 프로그램을 여러 계층으로 나누는 설계",
        "UI·도메인·데이터"
      ]
    ]
  ],
  [
    149,
    "REST API와 자원 모델링",
    "경기 기록을 일관된 통신 계약으로 제공하기",
    "REST는 자원, 표현, 균일 인터페이스, 무상태 상호작용 등의 제약을 가진 아키텍처 스타일이다. HTTP 기반 API에서 자원 이름과 메서드의 의미를 일관되게 설계하면 사용하기 쉬운 계약을 만들 수 있다. 모든 HTTP JSON API가 REST 제약을 충족하는 것은 아니다.",
    "GET /matches/42\n200 OK\n{\"id\":42,\"score\":120}\n\nPOST /matches\n201 Created\nLocation: /matches/43",
    "HTTP 계약 예시",
    "자원 /matches/42를 GET으로 조회한다. POST로 새 기록을 생성하는 예시에서는 201과 새 자원의 위치를 반환한다. 실제 요청 본문, 인증, 오류 정책은 추가 정의해야 한다.",
    "GET에 상태 변경을 숨기지 않는다. API가 반환하는 객체에 비밀값을 포함하지 않으며 요청마다 권한을 검증한다.",
    "기록 42를 찾을 수 없다면 일반적으로 어떤 상태인가?",
    "404 Not Found. 접근 권한과 정보 노출 정책에 따라 별도 처리할 수 있다.",
    [
      [
        "REST",
        "분산 하이퍼미디어 시스템을 위한 아키텍처 스타일",
        "자원과 균일 인터페이스"
      ],
      [
        "자원 (resource)",
        "URI로 식별할 수 있는 개념적 대상",
        "경기 기록 42"
      ],
      [
        "무상태성 (statelessness)",
        "요청에 필요한 문맥이 요청 자체에 포함되는 제약",
        "요청별 인증"
      ],
      [
        "Location 헤더",
        "새 자원이나 이동 대상의 URI 등을 전달하는 HTTP 헤더",
        "/matches/43"
      ]
    ]
  ],
  [
    150,
    "API 검증·오류·버전 관리",
    "실패도 계약의 일부로 설계하기",
    "API는 정상 응답뿐 아니라 입력 오류, 접근 거부, 서버 장애에 관한 응답 형식을 정의해야 한다. 클라이언트가 기계적으로 처리할 수 있는 오류 코드와 사람에게 도움이 되는 메시지를 구분한다. 호환되지 않는 변경에는 버전 또는 명확한 마이그레이션 계획이 필요하다.",
    "function validate(body){\n  if(!body||!Number.isInteger(body.score)||body.score<0)\n    return {status:400,error:{code:'INVALID_SCORE'}};\n  return {status:200,data:{score:body.score}};\n}\nconsole.log(validate({score:-1}).error.code);",
    "JavaScript · 교육 모형",
    "객체가 없거나 점수가 정수가 아니거나 음수이면 400 오류 객체를 만든다. 출력은 INVALID_SCORE다. 200은 이 교육용 검증 함수의 성공 상태이며 실제 저장 성공을 의미하지 않는다.",
    "스택 트레이스와 비밀 설정을 오류 응답에 그대로 포함하지 않는다. 입력 검증만으로 클라이언트 점수의 진위를 확인할 수는 없다.",
    "score가 문자열 '10'이면?",
    "정수 타입 검사를 통과하지 못해 400을 반환한다.",
    [
      [
        "API 계약",
        "요청·응답 형식과 오류·동작을 정의한 약속",
        "score는 비음수 정수"
      ],
      [
        "오류 코드 (error code)",
        "오류 유형을 프로그램이 식별하기 위한 값",
        "INVALID_SCORE"
      ],
      [
        "하위 호환성 (backward compatibility)",
        "기존 사용 방식이 새 버전에서도 유지되는 성질",
        "기존 필드 보존"
      ],
      [
        "API 버전 관리",
        "호환성과 변경을 관리하는 API 정책",
        "/v1/matches"
      ]
    ]
  ]
]);