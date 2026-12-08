/* EDU022 C++, Java, C#, Rust, TypeScript and tooling, 131–140 */
(globalThis.AcademyEncyclopediaRows ||= []).push(...[
  [
    131,
    "C++ 참조·템플릿·표준 알고리즘",
    "자료형이 달라도 공통 규칙을 재사용하기",
    "참조는 기존 객체에 대한 별칭으로 사용할 수 있다. 템플릿은 타입 등에 따라 코드가 구체화되는 방식을 제공한다. 표준 알고리즘은 컨테이너 순회와 검색 같은 반복 작업을 재사용하도록 돕는다.",
    "#include <iostream>\n#include <algorithm>\n#include <vector>\nint main(){\n    std::vector<int> hp{0,100,50};\n    auto n=std::count_if(hp.begin(),hp.end(),\n        [](int v){return v>0;});\n    std::cout << n << '\\n';\n}",
    "C++ · 컴파일 필요",
    "count_if는 범위 안에서 전달한 조건 함수가 참인 원소 수를 구한다. 람다는 v가 양수인지 검사한다. 결과는 2다. auto는 초기화 표현식에서 변수 타입을 추론한다.",
    "참조나 반복자가 가리키는 원본의 수명이 끝났는지 확인한다. auto는 동적 타이핑이 아니라 컴파일 시 타입 추론이다.",
    "조건을 v>=0으로 바꾸면?",
    "3이다.",
    [
      [
        "참조 (C++ reference)",
        "기존 객체에 대한 별칭을 만드는 언어 기능",
        "int& r=hp"
      ],
      [
        "템플릿 (template)",
        "타입 등을 매개변수화하여 선언을 작성하는 기능",
        "std::vector<int>"
      ],
      [
        "람다 (lambda)",
        "이름 없는 함수 객체를 만드는 표현",
        "[](int v){return v>0;}"
      ],
      [
        "auto (C++)",
        "초기화 표현식 등에 따라 타입을 추론하는 문법",
        "auto n=2"
      ]
    ]
  ],
  [
    132,
    "Java 클래스와 JVM",
    "객체의 상태와 동작을 함께 정의하기",
    "Java는 정적 타입을 사용하는 언어이며 일반적으로 바이트코드로 컴파일되어 JVM에서 실행된다. 클래스의 필드에 상태를, 메서드에 동작을 정의한다. 객체마다 개별 상태가 필요하다면 인스턴스 필드를 사용한다.",
    "class Main {\n    static class Hero {\n        int hp;\n        Hero(int hp){this.hp=hp;}\n        void hit(int d){hp=Math.max(0,hp-d);}\n    }\n    public static void main(String[] args){\n        Hero h=new Hero(100);\n        h.hit(30);\n        System.out.println(h.hp);\n    }\n}",
    "Java · JDK 필요",
    "Hero 생성자는 hp를 초기화한다. new는 새 객체를 생성한다. hit은 객체의 hp를 변경하고 main은 70을 출력한다. static 중첩 클래스는 바깥 Main 인스턴스를 요구하지 않는다.",
    "static 필드는 일반적으로 클래스에 속하며 인스턴스마다 별도로 존재하는 필드와 다르다. JVM에서 실행된다고 모든 플랫폼의 외부 라이브러리까지 자동 호환되는 것은 아니다.",
    "Hero 두 개를 별도로 만들면 hp가 공유되는가?",
    "아니다. 이 예제의 hp는 인스턴스 필드다.",
    [
      [
        "JVM",
        "Java 바이트코드 등을 실행하는 가상 머신",
        "Java Virtual Machine"
      ],
      [
        "JDK",
        "Java 개발에 필요한 도구와 실행 환경",
        "javac, java"
      ],
      [
        "바이트코드 (bytecode)",
        "가상 머신 등이 실행할 중간 명령 표현",
        "Java class 파일"
      ],
      [
        "인스턴스 필드",
        "개별 객체에 속하는 필드",
        "Hero.hp"
      ]
    ]
  ],
  [
    133,
    "Java 인터페이스와 컬렉션",
    "구현의 세부사항 대신 계약을 사용하기",
    "인터페이스는 구현체가 제공해야 하는 동작을 정의할 수 있다. 컬렉션은 여러 객체를 관리하는 구조다. List 인터페이스로 목록을 선언하면 구체적인 ArrayList 구현에 대한 의존을 일부 줄일 수 있다.",
    "import java.util.List;\nimport java.util.ArrayList;\nclass Main {\n    public static void main(String[] args){\n        List<Integer> hp=new ArrayList<>();\n        hp.add(100); hp.add(50);\n        System.out.println(hp.size());\n    }\n}",
    "Java · JDK 필요",
    "List<Integer>는 Integer 객체를 다루는 목록 계약을 나타낸다. ArrayList로 목록을 생성하고 두 값을 추가한다. int 값은 여기서 Integer로 자동 박싱된다. size는 2다.",
    "List<int>처럼 기본형을 제네릭 타입 인수로 사용할 수 없다. 인터페이스를 사용해도 구현체의 성능 특성은 알아야 한다.",
    "hp.get(0)의 결과는?",
    "100이다.",
    [
      [
        "ArrayList",
        "Java의 크기 변경 가능한 배열 기반 리스트",
        "new ArrayList<>()"
      ],
      [
        "박싱 (boxing)",
        "기본형 값을 대응하는 래퍼 객체로 변환하는 과정",
        "int → Integer"
      ],
      [
        "인터페이스 계약",
        "구현체가 제공하기로 한 동작의 약속",
        "List.add"
      ],
      [
        "접근 제한자",
        "이름이나 멤버 접근 범위를 조절하는 문법",
        "public, private"
      ]
    ]
  ],
  [
    134,
    "C#과 .NET의 기본 구조",
    "게임 컴포넌트를 작성할 때 만나는 언어",
    "C#은 정적 타입을 사용하는 언어로 .NET 기반 앱과 게임 개발 등에 이용된다. 속성(property)은 읽기와 쓰기 접근을 제어하는 데 유용하다. 아래는 일반 콘솔 예제로 Unity의 생명주기 메서드를 요구하지 않는다.",
    "using System;\nclass Hero {\n    public int Hp { get; private set; }\n    public Hero(int hp){ Hp=hp; }\n    public void Hit(int d){ Hp=Math.Max(0,Hp-d); }\n}\nclass Program {\n    static void Main(){\n        var h=new Hero(100);\n        h.Hit(30);\n        Console.WriteLine(h.Hp);\n    }\n}",
    "C# · .NET 환경 필요",
    "Hp는 외부에서 읽을 수 있지만 쓰기는 클래스 내부에서만 허용된다. 생성자가 체력을 초기화하고 Hit이 규칙에 따라 변경한다. 출력은 70이다. var는 정적 타입 추론 문법이다.",
    "Unity 프로젝트의 특정 API나 MonoBehaviour는 일반 .NET 콘솔 프로젝트에 그대로 존재하지 않는다. 엔진과 언어를 구분한다.",
    "외부 코드에서 h.Hp=50을 직접 실행하면?",
    "private set 때문에 해당 접근은 허용되지 않아 컴파일 오류가 발생한다.",
    [
      [
        ".NET",
        "여러 언어의 앱 개발과 실행을 지원하는 플랫폼",
        "C# 콘솔 앱"
      ],
      [
        "CLR",
        "관리 코드의 실행 환경인 공통 언어 런타임",
        "메모리 관리"
      ],
      [
        "자동 구현 속성",
        "접근자 선언으로 저장 필드를 자동 제공하는 C# 속성",
        "get; private set;"
      ],
      [
        "var (C#)",
        "지역 변수의 정적 타입을 추론하는 문법",
        "var h=new Hero(100)"
      ]
    ]
  ],
  [
    135,
    "C# 컬렉션·LINQ·게임 컴포넌트",
    "목록을 선언적으로 조회하기",
    "LINQ는 컬렉션 등에 대한 검색·변환을 일관된 형태로 작성할 수 있게 한다. Where는 조건에 맞는 원소를 선택하고 Select는 원소를 변환한다. 엔진의 매 프레임 실행 구간에서는 할당과 반복 비용을 별도로 측정한다.",
    "using System;\nusing System.Linq;\nclass Program {\n    static void Main(){\n        int[] hp={100,0,50};\n        var alive=hp.Where(v=>v>0).ToArray();\n        Console.WriteLine(alive.Length);\n    }\n}",
    "C# · .NET 환경 필요",
    "Where는 양수만 선택하는 열거를 제공한다. ToArray는 그 결과를 배열로 실현한다. 길이는 2다. 많은 LINQ 연산은 결과가 열거될 때 실행되므로 원본 상태와 실행 시점에 주의한다.",
    "가독성만 보고 핫 루프에서 모든 LINQ 호출을 무조건 사용하는 것은 적절하지 않을 수 있다. 실제 할당과 성능을 측정한다.",
    "Select(v=>v*2)를 배열 전체에 적용하면?",
    "100,0,50을 각각 두 배로 변환하여 200,0,100을 얻는다.",
    [
      [
        "LINQ",
        "C# 등에서 데이터 질의와 변환을 작성하는 기능",
        "Where, Select"
      ],
      [
        "지연 실행 (deferred execution)",
        "결과가 필요해질 때 연산을 수행하는 방식",
        "열거 시 Where 실행"
      ],
      [
        "ToArray",
        "열거 결과를 배열로 만드는 LINQ 메서드",
        "alive.ToArray()"
      ],
      [
        "델리게이트 (delegate)",
        "호출 가능한 메서드 등을 타입으로 표현하는 C# 기능",
        "Func<int,bool>"
      ]
    ]
  ],
  [
    136,
    "Rust 소유권과 빌림",
    "메모리 안전성을 타입과 수명 규칙으로 다루기",
    "Rust는 소유권, 빌림과 수명 규칙으로 많은 메모리 오류를 컴파일 시 방지하는 언어다. 소유권이 이동한 값을 이전 이름으로 사용하지 못하도록 검사하며 참조를 통해 값을 빌릴 수 있다. 가변 참조와 공유 참조의 사용 규칙도 중요하다.",
    "struct Hero { hp: i32 }\nfn hit(h: &mut Hero, d: i32) {\n    h.hp = (h.hp-d).max(0);\n}\nfn main() {\n    let mut h=Hero { hp:100 };\n    hit(&mut h,30);\n    println!(\"{}\",h.hp);\n}",
    "Rust · rustc 필요",
    "let mut은 변경 가능한 바인딩을 만들고 &mut h는 가변 참조를 전달한다. hit은 Hero의 소유권을 가져가지 않고 상태를 변경한다. 호출 이후 h를 다시 읽을 수 있고 출력은 70이다. 예제는 작은 비음수 입력을 전제로 한다.",
    "unsafe를 사용하면 추가 안전성 책임이 개발자에게 생긴다. 소유권 규칙이 계산 오류나 모든 자원 누수, 서비스 보안 문제를 방지하는 것은 아니다.",
    "hit에 h를 값으로 넘기고 Hero가 Copy가 아니라면 어떻게 되는가?",
    "소유권이 함수로 이동할 수 있어 기존 h를 이후 그대로 사용할 수 없다.",
    [
      [
        "소유권 (ownership)",
        "Rust에서 값의 수명과 이동을 관리하는 규칙",
        "값의 소유자"
      ],
      [
        "빌림 (borrowing)",
        "소유권 이동 없이 참조를 통해 값을 사용",
        "&h, &mut h"
      ],
      [
        "수명 (lifetime)",
        "참조가 유효할 수 있는 범위를 표현하는 규칙",
        "참조 유효성"
      ],
      [
        "mut",
        "Rust에서 변경 가능성을 나타내는 키워드",
        "let mut hp=100"
      ]
    ]
  ],
  [
    137,
    "Rust enum·Option·Result",
    "값이 없거나 작업이 실패하는 경우를 명시하기",
    "Rust의 enum은 여러 변형 중 하나를 표현하며 각 변형에 데이터를 담을 수 있다. Option은 Some 또는 None으로 값의 존재 여부를, Result는 Ok 또는 Err로 성공과 실패를 표현한다. match는 변형을 분기하고 빠진 패턴을 검사할 수 있다.",
    "fn lookup(id: u32) -> Option<i32> {\n    if id==1 { Some(100) } else { None }\n}\nfn main(){\n    match lookup(2) {\n        Some(hp)=>println!(\"HP {}\",hp),\n        None=>println!(\"not found\"),\n    }\n}",
    "Rust · rustc 필요",
    "id가 1이면 Some(100), 아니면 None을 반환한다. lookup(2)는 None이고 match의 두 번째 분기가 실행된다. 결과는 not found다. 마지막 표현식의 세미콜론 생략은 함수 반환에도 활용된다.",
    "unwrap으로 None이나 Err를 강제 추출하면 패닉이 발생할 수 있다. 실제 프로그램에서는 실패 가능성을 명시적으로 처리한다.",
    "lookup(1)을 호출하면 어느 분기로 들어가는가?",
    "Some(hp) 분기로 들어가 HP 100을 출력한다.",
    [
      [
        "Option",
        "Rust에서 값의 존재 여부를 표현하는 열거형",
        "Some(100), None"
      ],
      [
        "Result",
        "Rust에서 성공 또는 실패 결과를 표현하는 열거형",
        "Ok(value), Err(error)"
      ],
      [
        "match",
        "패턴에 따라 분기하는 Rust 표현식",
        "match lookup(2)"
      ],
      [
        "패닉 (panic)",
        "Rust에서 복구를 보장하지 않는 실행 실패 처리",
        "잘못된 unwrap"
      ]
    ]
  ],
  [
    138,
    "TypeScript 유니언·타입 좁히기·제네릭",
    "실행 전에 코드의 계약을 더 명확히 하기",
    "TypeScript는 JavaScript에 타입 표현과 정적 검사를 더한다. 유니언은 여러 타입의 가능성을 표현하며 판별 가능한 공통 속성을 검사해 타입을 좁힐 수 있다. 외부 JSON의 실제 데이터는 타입 선언만으로 검증되지 않는다.",
    "type State =\n  {kind:'playing', hp:number} |\n  {kind:'ended', winner:string};\nfunction label(s:State):string {\n  if(s.kind==='playing')return `HP ${s.hp}`;\n  return s.winner;\n}\nconsole.log(label({kind:'playing',hp:100}));",
    "TypeScript · 타입 검사 및 변환 필요",
    "State는 playing과 ended 중 하나의 객체 구조다. kind를 확인하면 해당 분기에서 hp 또는 winner 접근이 안전하다고 타입 검사기가 판단할 수 있다. 출력은 HP 100이다. 실행 시에는 JavaScript에 해당하는 코드가 동작한다.",
    "as로 타입을 단언하는 것은 런타임 검증이 아니다. 네트워크에서 온 데이터를 실제로 확인하는 코드를 따로 작성한다.",
    "ended 상태에 hp가 없는데 s.hp를 바로 읽어도 되는가?",
    "유니언이 좁혀지지 않았다면 일반적으로 타입 검사에서 오류가 된다.",
    [
      [
        "타입 좁히기 (narrowing)",
        "조건을 통해 가능한 타입 범위를 줄이는 분석",
        "s.kind==='playing'"
      ],
      [
        "판별 유니언",
        "공통 판별 속성으로 구별되는 객체 타입들의 유니언",
        "kind 필드"
      ],
      [
        "타입 단언 (type assertion)",
        "개발자가 특정 타입으로 해석하도록 지시하는 문법",
        "value as Hero"
      ],
      [
        "타입 소거 (type erasure)",
        "출력 JavaScript에서 타입 전용 표현이 제거되는 특성",
        "type 선언 제거"
      ]
    ]
  ],
  [
    139,
    "컴파일·실행·패키지 환경 비교",
    "언어별 실행 절차를 직접 구분하기",
    "소스 파일을 작성했다고 즉시 모든 환경에서 실행되는 것은 아니다. 언어마다 실행기, 컴파일러, 패키지 도구가 다르다. 아래 명령은 각 도구가 설치되고 해당 예제 프로젝트가 준비된 환경에서의 일반적인 예다. 실제 프로젝트의 설정과 사용 중인 도구 버전을 확인한다.",
    "# Python\npython main.py\n# C (POSIX 셸 예시)\ncc main.c -o demo\n./demo\n# Java\njavac Main.java\njava Main\n# C# (.NET 프로젝트)\ndotnet run\n# Rust (Cargo 프로젝트)\ncargo run",
    "셸 명령 · 각 도구 설치 필요",
    "Python은 해당 스크립트를 실행한다. C는 컴파일한 실행 파일을 호출한다. Java는 class 파일을 만든 뒤 JVM에서 Main을 실행한다. dotnet run과 cargo run은 준비된 프로젝트 설정에 따라 빌드와 실행을 수행한다.",
    "명령을 전부 같은 폴더에서 무작정 실행하지 않는다. Windows에서는 실행 파일 경로 등 명령 표기가 다를 수 있다. 패키지를 설치하기 전 출처와 버전을 확인한다.",
    "Rust 프로젝트의 빌드만 수행하고 실행하지 않으려면?",
    "Cargo 프로젝트에서는 cargo build를 사용한다.",
    [
      [
        "컴파일러 (compiler)",
        "소스를 다른 프로그램 표현으로 변환하는 도구",
        "cc, javac"
      ],
      [
        "Cargo",
        "Rust 프로젝트 빌드·의존성 관리 도구",
        "cargo run"
      ],
      [
        "가상 환경 (virtual environment)",
        "Python 프로젝트 의존성을 분리하는 환경",
        "venv"
      ],
      [
        "SDK",
        "특정 플랫폼 개발에 필요한 도구 묶음",
        "JDK, .NET SDK"
      ]
    ]
  ],
  [
    140,
    "언어 간 설계 비교와 개발 포트폴리오",
    "동일 기능을 여러 언어로 검증하기",
    "좋은 언어 학습은 문법 목록을 외우는 것을 넘어 같은 요구사항을 여러 환경에서 구현하고 결과를 비교하는 데 있다. 체력 감소의 입력, 출력, 허용 범위, 예외 정책을 명시하면 언어가 바뀌어도 테스트 기준을 유지할 수 있다. 브리치 웹 엔진과 Python 검증 스크립트처럼 실제 프로젝트에서 역할을 나눌 수도 있다.",
    "규칙: hp, damage는 0~10000 정수\n출력: max(0, hp-damage)\n사례 A: (100,30) → 70\n사례 B: (50,120) → 0\n사례 C: (0,0) → 0\n범위 밖 입력: 구현별로 거부 정책 확인",
    "언어 독립 테스트 명세",
    "공통 규칙과 세 사례를 먼저 작성한다. Python, C, JavaScript 등에서 같은 입력에 같은 결과를 요구한다. 범위 밖 입력의 처리 방법도 계약으로 명시하고 해당 언어의 예외·오류 표현을 적용한다. 언어별 도구에서 실제 테스트를 실행한 뒤 결과를 기록한다.",
    "코드가 유사하게 보인다는 이유로 의미와 동작이 같다고 단정하지 않는다. 정수 범위, 형 변환, 메모리 수명, 예외 처리 방식이 다를 수 있다.",
    "JavaScript와 Python 구현이 정상 사례만 모두 통과하면 전체 검증이 완료된 것인가?",
    "아니다. 잘못된 입력, 경계값과 실제 실행 환경까지 검토해야 한다.",
    [
      [
        "언어 독립 명세",
        "특정 언어 문법이 아니라 요구되는 동작으로 작성한 규칙",
        "입력·출력·예외"
      ],
      [
        "계약 테스트 (contract test)",
        "구현이 약속된 인터페이스와 동작을 지키는지 검사",
        "동일 피해 규칙"
      ],
      [
        "다언어 프로젝트",
        "서로 다른 언어를 역할에 맞게 함께 사용하는 프로젝트",
        "JS 게임 + Python 검사"
      ],
      [
        "호환성 (compatibility)",
        "정해진 환경·계약과 함께 동작할 수 있는 특성",
        "데이터 형식 호환"
      ]
    ]
  ]
]);