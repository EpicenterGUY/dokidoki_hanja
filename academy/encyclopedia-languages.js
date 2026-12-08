/* EDU022 language comparison and Python/C/C++, 121–130 */
(globalThis.AcademyEncyclopediaRows ||= []).push(...[
  [
    121,
    "언어 비교의 기준",
    "문법보다 실행 환경과 문제 해결 방식부터 비교하기",
    "프로그래밍 언어는 값을 표현하고 계산하며 흐름을 제어하는 공통 목적을 가진다. 그러나 자료형 검사 시점, 메모리 관리, 실행 환경, 라이브러리 생태계는 다르다. JavaScript는 웹, Python은 자동화와 데이터 처리, C와 C++은 시스템 및 엔진, C#은 Unity 등, Java는 JVM 생태계, Rust는 메모리 안전성을 중시하는 시스템 개발에서 활용된다. 같은 문제를 여러 언어로 풀면 공통 알고리즘과 언어별 문법을 구분할 수 있다.",
    "// JavaScript\nconst damage=(hp,d)=>Math.max(0,hp-d);\nconsole.log(damage(100,30));\n\n# Python (별도 파일)\ndef damage(hp, d):\n    return max(0, hp-d)\nprint(damage(100, 30))",
    "언어 비교 · 각각 별도 파일",
    "두 프로그램은 체력에서 피해를 빼고 하한을 0으로 제한한다. 함수 선언, 블록 표시, 출력 방식이 다르지만 둘 다 70을 계산한다. 언어를 선택할 때는 목표 플랫폼과 유지보수 비용을 먼저 고려한다.",
    "여러 언어를 한 파일에 섞어 그대로 실행하지 않는다. 정적 타입이 곧 모든 오류의 방지를 뜻하는 것도 아니다.",
    "웹 브라우저에서 작동하는 작은 게임을 만들 때 일반적으로 어떤 언어를 먼저 선택하는가?",
    "JavaScript 또는 JavaScript로 변환되는 TypeScript가 자연스럽다. 다른 언어도 WebAssembly 등의 방법으로 연결할 수 있다.",
    [
      [
        "정적 타이핑",
        "주로 실행 전에 타입 관계를 검사하는 방식",
        "TypeScript, Java"
      ],
      [
        "동적 타이핑",
        "값의 타입에 따라 실행 시 연산이 결정되는 방식",
        "Python"
      ],
      [
        "언어 생태계",
        "도구·라이브러리·개발자 공동체의 집합",
        "npm, PyPI"
      ],
      [
        "이식성 (portability)",
        "다른 실행 환경으로 옮겨 사용할 수 있는 정도",
        "다른 OS 지원"
      ]
    ]
  ],
  [
    122,
    "Python 변수와 기본 자료형",
    "들여쓰기와 값 중심의 문법",
    "Python은 들여쓰기로 코드 블록을 표현한다. 이름은 객체에 연결되고 별도 변수 선언 키워드 없이 대입할 수 있다. int, float, str, bool 등의 자료형이 있고 None은 값이 없음을 나타낸다. 수치 계산과 문자열을 혼동하지 않도록 변환을 명시한다.",
    "hp = 100\nname = 'Tank'\nalive = hp > 0\nprint(name, hp, alive)\nprint(int('30') + 10)",
    "Python 3",
    "hp는 정수 100, name은 문자열이다. 비교 결과 alive는 True다. int는 '30'을 정수로 바꾸므로 마지막 출력은 40이다. Python의 정수는 메모리 한도 내에서 큰 값을 표현할 수 있지만 float는 근사 표현이다.",
    "'30'+10은 문자열과 정수의 덧셈을 지원하지 않아 TypeError가 발생한다. int('abc')도 정상 변환되지 않는다.",
    "hp=0이라면 alive=hp>0은 무엇인가?",
    "False.",
    [
      [
        "int",
        "Python의 정수 자료형",
        "int('30')"
      ],
      [
        "str",
        "Python 문자열 자료형",
        "str(100)"
      ],
      [
        "None",
        "Python에서 값 없음 등을 나타내는 객체",
        "target=None"
      ],
      [
        "들여쓰기 (indentation)",
        "Python에서 블록 범위를 표시하는 공백",
        "if 다음 줄 네 칸"
      ]
    ]
  ],
  [
    123,
    "Python 조건문·반복문",
    "캐릭터 목록을 조건에 따라 처리하기",
    "Python의 if, elif, else는 분기를 표현하고 for는 반복 가능한 객체에서 값을 꺼낸다. range는 정수 범위를 표현한다. 목록을 순회하면서 각 값을 검사하면 생존 캐릭터 수와 같은 집계를 만들 수 있다.",
    "heroes = [100, 0, 50]\ncount = 0\nfor hp in heroes:\n    if hp > 0:\n        count += 1\nprint(count)\nprint(list(range(3)))",
    "Python 3",
    "for는 100, 0, 50 순서로 읽는다. 양수인 두 값에서만 count가 증가한다. 첫 출력은 2, 둘째 출력은 [0, 1, 2]다. range의 끝값은 포함되지 않는다.",
    "반복하면서 같은 리스트의 원소를 삭제하면 일부 원소를 건너뛸 수 있다. 필요한 경우 새 리스트를 만든다.",
    "range(2,5)를 리스트로 변환하면?",
    "[2, 3, 4].",
    [
      [
        "elif",
        "Python의 추가 조건 분기",
        "elif hp==0:"
      ],
      [
        "range",
        "정수의 일정한 범위를 표현하는 객체",
        "range(3)"
      ],
      [
        "반복 가능 객체 (iterable)",
        "원소를 차례로 순회할 수 있는 객체",
        "list, range"
      ],
      [
        "True / False",
        "Python의 불리언 상수",
        "hp>0"
      ]
    ]
  ],
  [
    124,
    "Python 리스트·딕셔너리·컴프리헨션",
    "캐릭터 데이터의 조회와 변환",
    "list는 순서 있는 가변 목록, dict는 키와 값의 대응, set은 중복 없는 값의 모음이다. 리스트 컴프리헨션은 순회와 조건을 결합해 새 리스트를 간결하게 표현한다. ID 조회와 목록 순회는 각각 적절한 자료구조로 처리한다.",
    "heroes = [{'id':'a','hp':100}, {'id':'b','hp':0}]\nalive = [h['id'] for h in heroes if h['hp'] > 0]\nby_id = {h['id']: h for h in heroes}\nprint(alive)\nprint(by_id['a']['hp'])",
    "Python 3",
    "첫 컴프리헨션은 생존한 a만 새 리스트에 담는다. 딕셔너리 컴프리헨션은 ID로 객체를 조회할 수 있게 만든다. 두 출력은 ['a']와 100이다. 딕셔너리에 저장된 객체는 원래 리스트의 객체와 참조를 공유한다.",
    "존재하지 않는 키를 []로 조회하면 KeyError가 발생한다. get이나 in으로 존재 여부를 처리한다. dict를 만든다고 깊은 복사가 되는 것은 아니다.",
    "by_id['a']['hp']=80으로 바꾸면 heroes[0]['hp']는?",
    "80이다. 같은 딕셔너리 객체를 참조한다.",
    [
      [
        "list",
        "Python의 순서 있는 가변 자료구조",
        "[100,0,50]"
      ],
      [
        "dict",
        "Python의 키-값 자료구조",
        "{'hp':100}"
      ],
      [
        "tuple",
        "Python의 변경 불가능한 순서 있는 컨테이너",
        "(3,4)"
      ],
      [
        "컴프리헨션 (comprehension)",
        "순회와 조건으로 자료구조를 생성하는 표현",
        "[x for x in xs if x>0]"
      ]
    ]
  ],
  [
    125,
    "Python 함수·기본값·예외",
    "작은 기능으로 규칙을 만들기",
    "def는 함수를 정의한다. 매개변수에 기본값을 줄 수 있으며, raise로 예외를 일으키고 try/except로 처리한다. 입력이 올바른지 확인하는 함수는 게임 설정 파일 검증이나 자동화에 활용할 수 있다.",
    "def damage(hp, amount=20):\n    if hp < 0 or amount < 0:\n        raise ValueError('negative value')\n    return max(0, hp-amount)\ntry:\n    print(damage(50))\nexcept ValueError as err:\n    print(err)",
    "Python 3",
    "amount 생략 시 20이 사용된다. 두 입력이 음수가 아니므로 30을 반환한다. 잘못된 값은 ValueError를 발생시킨다. 타입 힌트를 붙이더라도 실행 시 입력 검증은 별도다.",
    "기본값에 [] 같은 가변 객체를 직접 사용하면 호출 간 상태가 공유될 수 있다. 필요한 경우 None을 기본값으로 두고 함수 안에서 생성한다.",
    "damage(10,30)은 무엇을 반환하는가?",
    "0.",
    [
      [
        "def",
        "Python 함수 정의 키워드",
        "def damage(hp):"
      ],
      [
        "raise",
        "Python에서 예외를 발생시키는 문법",
        "raise ValueError('invalid')"
      ],
      [
        "except",
        "특정 예외를 받아 처리하는 블록",
        "except ValueError:"
      ],
      [
        "기본 인수",
        "호출 때 값을 생략하면 사용하는 기본값",
        "amount=20"
      ]
    ]
  ],
  [
    126,
    "Python 파일·JSON·자동화",
    "게임 데이터와 테스트 결과를 일괄 검사하기",
    "Python은 반복적인 파일 작업과 데이터 검증에 적합하다. with 문은 파일처럼 사용 후 정리해야 하는 자원을 안전하게 다루는 데 쓰인다. json 모듈은 JSON 텍스트와 Python 값을 변환한다. 아래는 파일 없이 문자열을 검사하는 예제다.",
    "import json\nraw = '[{\"id\":\"a\",\"hp\":100},{\"id\":\"b\",\"hp\":-5}]'\nheroes = json.loads(raw)\ninvalid = [h['id'] for h in heroes if h['hp'] <= 0]\nprint(invalid)",
    "Python 3",
    "json.loads는 문자열을 리스트와 딕셔너리로 변환한다. 체력이 0 이하인 객체의 ID를 모으면 ['b']가 된다. 실제 파일에서는 with open(path, encoding='utf-8') as f와 json.load(f)를 이용할 수 있다.",
    "잘못된 JSON, 필수 키 누락, 잘못된 자료형도 검사해야 한다. 파일을 자동으로 덮어쓰기 전에 결과를 검토한다.",
    "체력이 0인 캐릭터 c를 추가하면 invalid는?",
    "['b', 'c'].",
    [
      [
        "with 문",
        "컨텍스트 관리자와 함께 자원 사용 범위를 지정하는 문법",
        "with open(...) as f:"
      ],
      [
        "json.loads",
        "JSON 문자열을 Python 값으로 변환하는 함수",
        "json.loads(raw)"
      ],
      [
        "json.dumps",
        "Python 값을 JSON 문자열로 변환하는 함수",
        "json.dumps(data)"
      ],
      [
        "pathlib",
        "파일 경로를 객체로 다루는 Python 표준 모듈",
        "Path('hero.json')"
      ]
    ]
  ],
  [
    127,
    "C의 프로그램 구조와 정수 자료형",
    "기계와 가까운 실행 모델 이해하기",
    "C는 자료형을 선언하고 컴파일하여 실행 파일 등을 만드는 언어다. main은 일반적인 호스트 환경 프로그램의 시작 함수이며 표준 라이브러리를 사용해 입출력한다. 정수 자료형의 폭과 범위는 구현에 따라 달라질 수 있다.",
    "#include <stdio.h>\nint damage(int hp, int amount) {\n    int next = hp - amount;\n    return next > 0 ? next : 0;\n}\nint main(void) {\n    printf(\"%d\\n\", damage(100, 30));\n    return 0;\n}",
    "C · 컴파일 필요",
    "stdio.h를 포함해 printf 선언을 사용할 수 있다. damage는 두 int 값을 받아 결과 int를 반환한다. main에서 호출하고 %d로 정수를 출력한다. 이 예제의 작은 입력에서는 70이 출력된다.",
    "C의 부호 있는 정수 오버플로는 정의되지 않은 동작이 될 수 있다. 예제의 계산 범위를 실제 입력 전체에 무조건 일반화하지 않는다.",
    "damage(20,30)의 결과는?",
    "0.",
    [
      [
        "#include",
        "전처리기가 헤더 등을 포함하도록 하는 지시문",
        "#include <stdio.h>"
      ],
      [
        "main 함수",
        "일반 호스트 환경에서 프로그램의 진입점",
        "int main(void)"
      ],
      [
        "printf",
        "C 표준 출력 서식 함수",
        "printf(\"%d\",hp)"
      ],
      [
        "전처리기 (preprocessor)",
        "컴파일 전 지시문 등을 처리하는 단계",
        "#include"
      ]
    ]
  ],
  [
    128,
    "C 배열·문자열·포인터",
    "메모리 주소와 값 구분하기",
    "C 배열은 같은 타입의 원소를 연속 배치한다. 포인터는 객체나 함수 등을 가리키는 값이다. 배열 이름은 많은 표현식에서 첫 원소를 가리키는 포인터로 변환된다. 문자열은 널 문자로 끝나는 char 배열로 표현하는 방식이 흔하다.",
    "#include <stdio.h>\nint main(void) {\n    int hp[3]={100,50,0};\n    int *p=&hp[1];\n    *p=80;\n    printf(\"%d\\n\",hp[1]);\n    return 0;\n}",
    "C · 컴파일 필요",
    "&hp[1]은 두 번째 원소의 주소를 얻는다. p는 그 주소를 보관하고 *p=80은 가리키는 원소를 수정한다. 따라서 hp[1]은 80이다. 포인터와 가리키는 객체는 서로 다른 개념이다.",
    "배열 경계를 넘어 접근하거나 유효하지 않은 주소를 역참조하면 정의되지 않은 동작이 발생할 수 있다. C는 일반 배열 접근에 자동 경계 검사를 보장하지 않는다.",
    "p가 &hp[0]이라면 *p=80은 어느 원소를 바꾸는가?",
    "첫 번째 원소 hp[0].",
    [
      [
        "포인터 (pointer)",
        "객체나 함수 등을 가리키는 값",
        "int *p"
      ],
      [
        "주소 연산자 (&)",
        "객체 등의 주소를 얻는 연산자",
        "&hp[1]"
      ],
      [
        "역참조 (dereference)",
        "포인터가 가리키는 대상을 참조하는 연산",
        "*p"
      ],
      [
        "널 문자",
        "C 문자열 종료에 사용하는 값 0인 문자",
        "'\\0'"
      ]
    ]
  ],
  [
    129,
    "C 구조체와 메모리 수명",
    "캐릭터 상태를 하나의 자료로 관리하기",
    "struct는 서로 다른 자료형의 필드를 한 자료형으로 묶는다. C에서는 객체의 저장 기간과 수명을 이해해야 한다. 동적 할당은 필요한 크기의 메모리를 요청하고 사용이 끝난 뒤 해제하는 방식이다. 아래 예제는 자동 저장 기간의 구조체만 사용한다.",
    "#include <stdio.h>\ntypedef struct { int hp; float speed; } Hero;\nvoid hit(Hero *h, int d) {\n    h->hp = h->hp > d ? h->hp-d : 0;\n}\nint main(void) {\n    Hero h={100,120.0f};\n    hit(&h,30);\n    printf(\"%d\\n\",h.hp);\n    return 0;\n}",
    "C · 컴파일 필요",
    "Hero 구조체에는 hp와 speed가 있다. hit에 h의 주소를 전달하므로 함수 안의 h->hp 변경이 원본에 적용된다. 70이 출력된다. 자동 객체의 수명은 해당 블록의 실행 범위와 관련된다.",
    "malloc으로 할당한 메모리는 실패 여부와 해제를 관리한다. 해제된 메모리를 다시 접근하거나 지역 객체의 수명이 끝난 뒤 주소를 사용하는 것은 위험하다.",
    "hit에 구조체 값을 복사해서 전달하면 원본도 바뀌는가?",
    "일반적인 값 전달에서는 복사본만 변경된다. 원본을 바꾸려면 포인터 등의 방법을 이용한다.",
    [
      [
        "struct",
        "여러 필드를 묶는 C 자료형 정의",
        "struct Hero"
      ],
      [
        "typedef",
        "기존 자료형에 별칭을 정의하는 문법",
        "typedef ... Hero"
      ],
      [
        "동적 할당",
        "실행 중 필요한 메모리를 확보하는 작업",
        "malloc"
      ],
      [
        "댕글링 포인터 (dangling pointer)",
        "수명이 끝난 객체 등을 가리키는 포인터",
        "해제된 객체 주소"
      ]
    ]
  ],
  [
    130,
    "C++ 클래스와 RAII",
    "자원 수명을 객체 수명에 연결하기",
    "C++은 C와 유사한 저수준 표현을 지원하면서 클래스, 템플릿, 표준 컨테이너 등 다양한 추상화를 제공한다. RAII는 객체의 생성과 소멸에 자원 관리를 연결하는 관행이다. std::vector는 동적 배열 저장 공간을 자체 관리한다.",
    "#include <iostream>\n#include <vector>\nint main(){\n    std::vector<int> hp{100,50,0};\n    hp.push_back(80);\n    for(int v:hp) std::cout << v << ' ';\n}",
    "C++ · 컴파일 필요",
    "vector<int>는 int 원소의 동적 배열이다. push_back으로 80을 추가한다. 범위 기반 for는 네 원소를 순회한다. 출력은 100 50 0 80이다. vector 객체가 소멸할 때 소유한 저장 공간을 정리한다.",
    "vector 확장 과정에서 기존 원소를 가리키는 포인터나 반복자가 무효화될 수 있다. RAII가 모든 메모리 오류를 자동 방지하는 것은 아니다.",
    "hp.size()는 몇인가?",
    "4.",
    [
      [
        "std::vector",
        "C++ 표준 라이브러리의 동적 배열 컨테이너",
        "std::vector<int>"
      ],
      [
        "RAII",
        "자원 관리를 객체 수명에 결부하는 C++ 관행",
        "vector 소멸 시 자원 정리"
      ],
      [
        "소멸자 (destructor)",
        "객체 수명이 끝날 때 호출되는 특수 멤버 함수",
        "~Hero()"
      ],
      [
        "반복자 (iterator)",
        "컨테이너 원소에 접근하고 순회하는 추상 표현",
        "vector.begin()"
      ]
    ]
  ]
]);