const THEORY_ITEMS = [
  {
    category: "Teoría de Números",
    title: "Aritmética Modular y Restos Potenciales",
    content: `
      <p>Decimos que $a \\equiv b \\pmod{m}$ si $m$ divide a $a - b$. Las congruencias se suman, restan y multiplican como igualdades normales.</p>
      <ul>
        <li><strong>Pequeño Teorema de Fermat:</strong> Si $p$ es primo y $p \\nmid a$, entonces $a^{p-1} \\equiv 1 \\pmod{p}$.</li>
        <li><strong>Restos cuadráticos clave:</strong> Todo cuadrado perfecto cumple $n^2 \\equiv 0, 1 \\pmod{3}$, $n^2 \\equiv 0, 1 \\pmod{4}$ y $n^2 \\equiv 0, 1, 4 \\pmod{5}$. Muy útil para demostrar que una ecuación diofántica no tiene solución.</li>
        <li><strong>Divisibilidad por $9$ y $11$:</strong> Un número es congruente con la suma de sus cifras módulo $9$, y con la suma alternada de sus cifras módulo $11$.</li>
      </ul>
    `
  },
  {
    category: "Teoría de Números",
    title: "Descomposición Factorial y Divisores",
    content: `
      <p>Si $n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$ es la factorización prima de $n$:</p>
      <ul>
        <li><strong>Número de divisores positivos:</strong> $\\tau(n) = (a_1 + 1)(a_2 + 1)\\cdots(a_k + 1)$.</li>
        <li><strong>Identidad de Sophie Germain y factorizaciones típicas:</strong> $a^2 - b^2 = (a-b)(a+b)$, $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$, y $ab + a + b + 1 = (a+1)(b+1)$ (truco clave para ecuaciones diofánticas).</li>
        <li><strong>Máximo exponente de un primo en $n!$ (Legendre):</strong> $v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor$.</li>
      </ul>
    `
  },
  {
    category: "Álgebra",
    title: "Fórmulas de Cardano-Vieta y Polinomios",
    content: `
      <p>Para un polinomio $P(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_0$ con raíces $r_1, r_2, \\dots, r_n$:</p>
      <ul>
        <li><strong>Suma de raíces:</strong> $r_1 + r_2 + \\dots + r_n = -\\frac{a_{n-1}}{a_n}$.</li>
        <li><strong>Producto de raíces:</strong> $r_1 r_2 \\cdots r_n = (-1)^n \\frac{a_0}{a_n}$.</li>
        <li><strong>Truco de divisibilidad entera:</strong> Si $P(x)$ tiene coeficientes enteros, entonces $(a - b)$ divide a $P(a) - P(b)$ para cualesquiera enteros $a \\neq b$.</li>
      </ul>
    `
  },
  {
    category: "Álgebra",
    title: "Desigualdades Clásicas (AM-GM y Cauchy-Schwarz)",
    content: `
      <ul>
        <li><strong>Desigualdad de las Medias (AM-GM):</strong> Para reales positivos $x_1, \\dots, x_n$, se cumple $\\frac{x_1 + \\dots + x_n}{n} \\ge \\sqrt[n]{x_1 \\cdots x_n}$, con igualdad si y solo si $x_1 = \\dots = x_n$. Caso muy frecuente: $x + \\frac{1}{x} \\ge 2$ para $x > 0$.</li>
        <li><strong>Cauchy-Schwarz:</strong> $(a_1^2 + \\dots + a_n^2)(b_1^2 + \\dots + b_n^2) \\ge (a_1b_1 + \\dots + a_nb_n)^2$.</li>
        <li><strong>Discriminante cuadrático:</strong> $ax^2 + bx + c \\ge 0$ para todo $x \\in \\mathbb{R}$ si y solo si $a > 0$ y $\\Delta = b^2 - 4ac \\le 0$.</li>
      </ul>
    `
  },
  {
    category: "Geometría",
    title: "Ángulos en la Circunferencia, Potencia y Semejanza",
    content: `
      <ul>
        <li><strong>Ángulo inscrito y central:</strong> Un ángulo inscrito mide la mitad del arco que abarca. Todo ángulo inscrito que abarca un diámetro mide $90^\\circ$.</li>
        <li><strong>Cuadriláteros cíclicos:</strong> Un cuadrilátero $ABCD$ es inscriptible en una circunferencia si y solo si $\\angle A + \\angle C = 180^\\circ$ (o $\\angle ABD = \\angle ACD$).</li>
        <li><strong>Teorema de la Bisectriz:</strong> En $\\triangle ABC$, si la bisectriz de $\\angle A$ corta a $BC$ en $D$, entonces $\\frac{BD}{DC} = \\frac{AB}{AC}$.</li>
        <li><strong>Área y radios:</strong> $S = \\frac{1}{2}ab\\sin C = r \\cdot s = \\frac{abc}{4R}$, donde $s$ es el semiperímetro, $r$ el inradio y $R$ el circunradio.</li>
      </ul>
    `
  },
  {
    category: "Combinatoria",
    title: "Conteo, Barras y Estrellas y Principio del Palomar",
    content: `
      <ul>
        <li><strong>Combinaciones con repetición (Barras y Estrellas):</strong> El número de soluciones enteras no negativas de $x_1 + x_2 + \\dots + x_k = n$ es $\\binom{n + k - 1}{k - 1}$. Si $x_i \\ge 1$, es $\\binom{n - 1}{k - 1}$.</li>
        <li><strong>Principio del Palomar (Dirichlet):</strong> Si repartes $n + 1$ objetos en $n$ cajas, al menos una caja contiene $2$ o más objetos.</li>
        <li><strong>Invariantes y paridad:</strong> En juegos o procesos paso a paso, busca una cantidad (paridad, suma módulo $3$, coloreado de tablero) que no cambie tras cada movimiento.</li>
      </ul>
    `
  },
  {
    category: "Lógica y TMUA",
    title: "Trampas Lógicas y Suficiencia/Necesidad (Clave en TMUA)",
    content: `
      <p>El <strong>TMUA (Test of Mathematics for University Admission)</strong> evalúa rigor lógico y contraejemplos tanto como cálculo:</p>
      <ul>
        <li><strong>Implicación ($P \\Rightarrow Q$):</strong> Solo es falsa cuando $P$ es verdadera y $Q$ es falsa. Su contrarrecíproco ($\\neg Q \\Rightarrow \\neg P$) es siempre equivalente, pero su recíproco ($Q \\Rightarrow P$) NO lo es.</li>
        <li><strong>Negación de cuantificadores:</strong> La negación de «para todo $x$, $P(x)$» es «existe al menos un $x$ tal que $\\neg P(x)$» (basta un contraejemplo).</li>
        <li><strong>Cuidado con raíces y divisiones:</strong> Nunca dividas una ecuación por una expresión que pueda valer $0$ sin analizar ese caso aparte; y recuerda que $\\sqrt{x^2} = |x|$, no $x$.</li>
      </ul>
    `
  }
];
