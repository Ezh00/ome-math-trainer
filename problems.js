/* ============================================================
   problems.js: the question bank
   ------------------------------------------------------------
   Each problem is an object with these fields:
     id         unique label, e.g. "ALG-1"
     topic      "Álgebra" | "Combinatoria" | "Geometría" | "Teoría de Números"
     year       the competition year, as a number, e.g. 2024
     difficulty "Fácil" | "Medio" | "Difícil"
     question   the problem text. Put math between $...$
     answer     the correct answer as a string: "42", "-7", "65/8"
     hint       a nudge in the right direction
     solution   a short worked solution

   NOTE ON BACKSLASHES: inside a JavaScript string, a single
   backslash is an escape character. So the LaTeX command \frac
   must be written as "\\frac", \sqrt as "\\sqrt", and so on.

   IMPORTANT: the problems below are ORIGINAL practice problems,
   not real past OME problems. Their year values are placeholders
   so the Year filter has something to work with. When you add real
   past problems, use their true year, and replace or remove these.

   To add a problem, copy any block below, change its fields,
   and give it a new id. app.js picks it up automatically.
   ============================================================ */

const PROBLEMS = [
    {
    id: "OME-M25-5",
    topic: "Teoría de Números",
    year: 2025,
    difficulty: "Fácil",
    question: "¿Cuál es el resto de dividir entre $400$ la suma de las $102$ primeras potencias de $7$, es decir, $7^0 + 7^1 + 7^2 + \\dots + 7^{99} + 7^{100} + 7^{101}$?",
    answer: "8",
    hint: "Calcula $7^0 + 7^1 + 7^2 + 7^3$ y agrupa las potencias de cuatro en cuatro.",
    solution: "Observamos que $7^0 + 7^1 + 7^2 + 7^3 = 1 + 7 + 49 + 343 = 400$. Por tanto, la suma de cuatro potencias consecutivas es múltiplo de $400$: $7^k + 7^{k+1} + 7^{k+2} + 7^{k+3} = 7^k(7^0 + 7^1 + 7^2 + 7^3) = 400 \\cdot 7^k$. Como $102 = 4 \\cdot 25 + 2$, agrupamos los últimos $100$ términos en $25$ bloques de $4$, quedando $7^0 + 7^1 + 400(7^2 + 7^6 + \\dots + 7^{98})$. Así, el resto de dividir entre $400$ es $7^0 + 7^1 = 1 + 7 = 8$."
  },
  {
    id: "OME-M25-6",
    topic: "Álgebra",
    year: 2025,
    difficulty: "Fácil",
    question: "Sea $P(x)$ un polinomio de quinto grado con coeficientes enteros. Sabemos que: (i) $P(x)$ tiene al menos una raíz entera, (ii) $P(2) = 13$, y (iii) $P(10) = 5$. Encuentra una de las raíces enteras de $P(x)$.",
    answer: "15",
    hint: "Si $t$ es una raíz entera de un polinomio con coeficientes enteros, entonces $(a - t)$ divide a $P(a)$ para cualquier entero $a$.",
    solution: "Escribimos $P(x) = (x - 2)Q(x) + 13$ con $Q(x)$ de coeficientes enteros. Si $t$ es raíz entera, $0 = (t - 2)Q(t) + 13 \\implies (2 - t)Q(t) = 13$, así que $2 - t$ divide a $13$, por lo que $t \\in \\{1, 3, -11, 15\\}$. Análogamente, $P(x) = (x - 10)R(x) + 5 \\implies (10 - t)R(t) = 5$, así que $10 - t$ divide a $5$, por lo que $t \\in \\{9, 11, 5, 15\\}$. El único valor común es $t = 15$."
  },
  {
    id: "OME-M25-7",
    topic: "Geometría",
    year: 2025,
    difficulty: "Fácil",
    question: "Sea $ABCD$ un cuadrilátero con $AB = 48$, $CD = 60$, $\\angle BAD = \\angle ADC = 60^\\circ$ y $\\angle DCB = 90^\\circ$. Determina la longitud del lado $DA$.",
    answer: "72",
    hint: "Prolonga los lados $AB$ y $CD$ hasta que se corten en un punto $E$ para formar un triángulo equilátero $AED$.",
    solution: "Sea $E$ la intersección de las rectas $AB$ y $CD$. Como $\\angle BAD = \\angle ADC = 60^\\circ$, se tiene $\\angle DEA = 60^\\circ$ y el triángulo $AED$ es equilátero. Sea $x = BE$. Como $\\angle DCB = 90^\\circ$, el triángulo $CBE$ es rectángulo en $C$ con $\\angle CEB = 60^\\circ$, luego $EC = x \\cos 60^\\circ = \\frac{x}{2}$. Igualando los lados del triángulo equilátero: $AE = DE \\iff 48 + x = 60 + \\frac{x}{2} \\iff \\frac{x}{2} = 12 \\iff x = 24$. Por tanto, $DA = AE = 48 + 24 = 72$."
  },
  {
    id: "OME-M25-8",
    topic: "Álgebra",
    year: 2025,
    difficulty: "Medio",
    question: "La función $f(x)$ está definida en el intervalo $[0, 1]$ y cumple: (i) $f(1 - x) = 1 - f(x)$ para todo $x \\in [0, 1]$, (ii) $f(\\frac{1}{3}x) = \\frac{1}{2}f(x)$ para todo $x \\in [0, 1]$, y (iii) $f(a) \\le f(b)$ para $0 \\le a \\le b \\le 1$. ¿Cuál es el valor de $f\\left(\\frac{6}{7}\\right)$?",
    answer: "3/4",
    hint: "Calcula primero $f(0)$, $f(1)$, $f(1/2)$ y $f(1/3)$, y usa la monotonía (iii) para acotar $f(3/7)$.",
    solution: "Por (ii), $f(0) = \\frac{1}{2}f(0) \\implies f(0) = 0$, y por (i), $f(1) = 1 - f(0) = 1$. Luego $f(\\frac{1}{3}) = \\frac{1}{2}f(1) = \\frac{1}{2}$, y $f(\\frac{1}{2}) = 1 - f(\\frac{1}{2}) \\implies f(\\frac{1}{2}) = \\frac{1}{2}$. Como $f$ es creciente y $\\frac{1}{3} \\le \\frac{3}{7} \\le \\frac{1}{2}$, se deduce que $f(\\frac{3}{7}) = \\frac{1}{2}$. Finalmente, $f(\\frac{1}{7}) = f(\\frac{1}{3} \\cdot \\frac{3}{7}) = \\frac{1}{2}f(\\frac{3}{7}) = \\frac{1}{4}$, por lo que $f(\\frac{6}{7}) = 1 - f(\\frac{1}{7}) = 1 - \\frac{1}{4} = \\frac{3}{4}$."
  },
  {
    id: "OME-M25-9",
    topic: "Geometría",
    year: 2025,
    difficulty: "Medio",
    question: "En un triángulo rectángulo $ABC$ con $\\angle BCA = 90^\\circ$, se trazan sobre la hipotenusa $AB$ dos arcos de circunferencia $CQ$ y $CP$ con centros en $A$ y $B$, respectivamente ($P$ y $Q$ sobre $AB$). Demuestra que $\\frac{1}{2}PQ^2 = AP \\cdot BQ$. (Escribe 'Demostración' para ver la solución).",
    answer: "Demostración",
    hint: "Llama $a = BC$, $b = AC$ y $c = AB$. Expresa $AP$, $BQ$ y $PQ$ en función de $a, b, c$ y usa $c^2 = a^2 + b^2$.",
    solution: "Sean $a = BC$, $b = AC$ y $c = AB$, con $c^2 = a^2 + b^2$. Como $A$ y $B$ son centros de los arcos, $AQ = AC = b$ y $BP = BC = a$. Entonces $AP = c - a$, $BQ = c - b$ y $PQ = c - (c - a) - (c - b) = a + b - c$. Desarrollando: $PQ^2 = (a + b - c)^2 = a^2 + b^2 + c^2 + 2ab - 2ac - 2bc = 2c^2 + 2ab - 2ac - 2bc = 2(c - a)(c - b) = 2 AP \\cdot BQ$, de donde $\\frac{1}{2}PQ^2 = AP \\cdot BQ$."
  },
  {
    id: "OME-M25-10",
    topic: "Combinatoria",
    year: 2025,
    difficulty: "Medio",
    question: "Pablo tiene fichas de colores: seis rojas, tres azules y tres verdes. Quiere colocarlas en fila de forma que no haya nunca dos del mismo color juntas. ¿De cuántas formas puede hacerlo?",
    answer: "100",
    hint: "Coloca primero las $6$ fichas rojas y analiza cómo repartir las otras $6$ fichas en los $5$ huecos interiores y los $2$ extremos.",
    solution: "Colocadas las $6$ rojas ($R\\_R\\_R\\_R\\_R\\_R$), hay $5$ huecos interiores que deben contener al menos una ficha azul ($A$) o verde ($V$). Con $6$ fichas restantes, hay dos casos: (a) Un hueco interior lleva $2$ fichas alternadas ($AV$ o $VA$) y los otros $4$ llevan $1$ ficha: elegimos el hueco doble ($5$ opciones), su orden ($2$ opciones) y qué $2$ de los $4$ huecos simples llevan azul ($\\binom{4}{2} = 6$), dando $5 \\cdot 2 \\cdot 6 = 60$ filas. (b) Cada uno de los $5$ huecos interiores lleva $1$ ficha y la sexta va al principio o al final ($2$ opciones): elegimos en cuáles $3$ de los $6$ puestos va el color azul ($\\binom{6}{3} = 20$), dando $2 \\cdot 20 = 40$ filas. Total: $60 + 40 = 100$ filas."
  },
  {
    id: "OME-M26-1",
    topic: "Teoría de Números",
    year: 2026,
    difficulty: "Fácil",
    question: "¿Cuál es el menor entero positivo $n$ tal que $N = \\frac{n!}{(n+3)(n+4)(n+5)}$ es entero?",
    answer: "11",
    hint: "Para que $N$ sea entero, ninguno de los tres enteros consecutivos $n+3, n+4, n+5$ puede ser un número primo.",
    solution: "Si alguno de los tres números $n+3, n+4, n+5$ fuera primo, al ser mayor que $n$ no dividiría a $n!$ y $N$ no sería entero. Por tanto, los tres deben ser números compuestos consecutivos. La primera terna de compuestos consecutivos es $8, 9, 10$ ($n = 5$), pero $\\frac{5!}{8 \\cdot 9 \\cdot 10} = \\frac{120}{720}$ no es entero. La siguiente terna es $14, 15, 16$, que corresponde a $n + 3 = 14 \\implies n = 11$, donde $14 = 2 \\cdot 7$, $15 = 3 \\cdot 5$ y $16 = 2^4$ dividen claramente a $11!$."
  },
  {
    id: "OME-M26-2",
    topic: "Geometría",
    year: 2026,
    difficulty: "Medio",
    question: "El cuadrilátero $ABCD$, con $AB < BC$, es un paralelogramo. La bisectriz interior del ángulo $\\angle ABC$ corta al lado $AD$ en el punto $P$. Si $PD = 65$ y $BP = PC = 78$, calcula la medida del lado $AB$.",
    answer: "52",
    hint: "Demuestra que los triángulos $BPA$ y $BCP$ son isósceles y semejantes entre sí.",
    solution: "Sea $AB = x$. Como $BC \\parallel AD$ y $BP$ es bisectriz de $\\angle ABC$, se tiene $\\angle ABP = \\angle PBC = \\angle BPA = \\alpha$, luego el triángulo $BAP$ es isósceles con $AP = AB = x$ y $BC = AD = x + 65$. Además, como $BP = PC = 78$, el triángulo $BCP$ es isósceles con $\\angle BCP = \\angle PBC = \\alpha$, por lo que $\\triangle BPA \\sim \\triangle BCP$. De la semejanza: $\\frac{78}{x + 65} = \\frac{x}{78} \\implies x^2 + 65x - 78^2 = 0$. Resolviendo la ecuación cuadrática se obtiene $x = \\frac{13(-5 + 13)}{2} = 52$."
  },
  {
    id: "OME-M26-3",
    topic: "Álgebra",
    year: 2026,
    difficulty: "Fácil",
    question: "Sean $a, b, c$ números reales positivos tales que $a \\cdot c = 9$. Sabemos que, cualesquiera que sean los números reales $x, y$ no nulos, se tiene que $P(x, y) = \\frac{a}{x^2} + \\frac{b}{xy} + \\frac{c}{y^2} \\ge 0$. ¿Cuál es el mayor valor posible que puede tomar $b$?",
    answer: "6",
    hint: "Multiplica la expresión por $y^2$ y haz el cambio de variable $t = \\frac{y}{x}$ para obtener un polinomio cuadrático en $t$.",
    solution: "Multiplicando por $y^2 > 0$ y haciendo $t = \\frac{y}{x}$, la condición equivale a que $p(t) = at^2 + bt + c \\ge 0$ para todo $t \\in \\mathbb{R}$. Como $a > 0$, esto ocurre si y solo si el discriminante cumple $\\Delta = b^2 - 4ac \\le 0$. Dado que $ac = 9$, tenemos $b^2 \\le 36 \\implies b \\le 6$. El mayor valor posible es $b = 6$."
  },
  {
    id: "OME-M26-4",
    topic: "Teoría de Números",
    year: 2026,
    difficulty: "Medio",
    question: "Para cada entero positivo $n$, designamos por $p(n)$ al producto de las cifras de $n$ (por ejemplo, $p(428) = 64$). ¿Cuál es el menor $n$ tal que $p(n + 25) = p(n) + 25$?",
    answer: "30",
    hint: "Comprueba primero que $n$ debe tener al menos dos cifras y analiza si sumar $25$ produce llevada en la cifra de las decenas.",
    solution: "Si $n$ tiene una cifra ($1 \\le n \\le 9$), $p(n) = n$, y se comprueba directamente que ningún valor funciona. Si $75 \\le n \\le 99$, $n+25$ tiene tres cifras y $p(n+25) < p(n) + 25$. Sea $n = 10a + b$ ($1 \\le a \\le 7$). Si $b < 5$, no hay llevada al sumar $25$, luego $p(n+25) = (a+2)(b+5)$. Igualando: $(a+2)(b+5) = ab + 25 \\implies 5a + 2b = 15$. Como $b < 5$, la única solución entera es $b = 0, a = 3$, es decir, $n = 30$. (Si $b \\ge 5$, habría llevada y $(a+3)(b-5) = ab + 25 \\implies 3b - 5a = 40$, imposible para $b \\le 9$)."
  },
  {
    id: "OME-M26-5",
    topic: "Combinatoria",
    year: 2026,
    difficulty: "Medio",
question: "Álvaro ha preparado una lista con $7$ problemas de números, $6$ de combinatoria y $5$ de geometría. Quiere usarlos todos para configurar dos sesiones de preparación de $9$ problemas cada una, fijándose solamente en cuántos problemas de cada área van en cada sesión. ¿De cuántas formas puede confeccionar las listas de sus dos sesiones?",
answer: "36",
hint: "Basta elegir cuántos problemas de combinatoria ($0$ a $6$) y de geometría ($0$ a $5$) van en la primera sesión, restando los casos donde su suma sea mayor que $9$ o menor que $2$.",
solution: "Como hay $7 + 6 + 5 = 18$ problemas en total, cada sesión tiene $9$ problemas y queda determinada por el número $c \in \{0,\dots,6\}$ de problemas de combinatoria y $g \in \{0,\dots,5\}$ de geometría de la primera sesión ($7 \cdot 6 = 42$ parejas). El número de problemas de números será $9 - c - g$, que debe cumplir $0 \le 9 - c - g \le 7 \iff 2 \le c + g \le 9$. Descartamos los casos con $c + g > 9$: $(6,4), (6,5), (5,5)$ ($3$ casos) y los casos con $c + g < 2$: $(0,0), (1,0), (0,1)$ ($3$ casos). Total: $42 - 3 - 3 = 36$ maneras."
},
{
id: "OME-M26-6",
topic: "Geometría",
year: 2026,
difficulty: "Difícil",
question: "En el triángulo isósceles $ABC$, con $AB = AC$, la bisectriz del ángulo $\angle CBA$ corta al lado $AC$ en el punto $D$ tal que $AD + BD = BC$. Determina la medida en grados del ángulo $\angle BAC$.",
answer: "100",
hint: "Toma un punto $E$ sobre el lado $BC$ tal que $BE = BD$ (así $EC = AD$) y aplica el teorema de la bisectriz.",
solution: "Sea $\alpha = \angle BAC$ y $\beta = \angle ABC$. Toma $E$ sobre $BC$ tal que $BE = BD$; entonces $EC = BC - BE = AD = AB - DC$ (no, $AC - DC = AD = EC$). Por el teorema de la bisectriz, $\frac{AD}{AB} = \frac{DC}{BC}$, y como $AB = AC$ y $AD = EC$, tenemos $\frac{EC}{AC} = \frac{DC}{BC}$. Por tanto, $\triangle ABC \sim \triangle EDC$, de donde $\angle DEC = \alpha$ y $\angle EDC = \beta$. Así, $\angle DEB = 180^\circ - \alpha$. Como $\triangle BDE$ es isósceles ($BE = BD$) con ángulo en $B$ igual a $\frac{\beta}{2} = \frac{180^\circ - \alpha}{4}$, sumando ángulos en $\triangle BDE$: $2(180^\circ - \alpha) + \frac{180^\circ - \alpha}{4} = 180^\circ \implies \frac{9}{4}(180^\circ - \alpha) = 180^\circ \implies 180^\circ - \alpha = 80^\circ \implies \alpha = 100^\circ$."
},
{
id: "OME-M26-7",
topic: "Teoría de Números",
year: 2026,
difficulty: "Medio",
question: "Encuentra todos los enteros positivos $a, b$ que verifican $a! = b^2 + 44$.",
answer: "a = 6, b = 26",
hint: "Prueba valores pequeños de $a$ hasta $a = 6$, y para $a \ge 7$ analiza la ecuación módulo $7$.",
solution: "Como $a! > 44$, debe ser $a \ge 5$. Para $a = 5$: $120 - 44 = 76$, que no es cuadrado. Para $a = 6$: $720 - 44 = 676 = 26^2$, que da la solución $a = 6, b = 26$. Para $a \ge 7$, $7$ divide a $a!$, luego $b^2 + 44 \equiv b^2 + 2 \equiv 0 \pmod{7}$, es decir, $b^2 \equiv 5 \pmod{7}$. Sin embargo, los restos cuadráticos módulo $7$ son solo $0, 1, 4, 2$, por lo que no hay más soluciones."
},
{
id: "OME-M26-8",
topic: "Teoría de Números",
year: 2026,
difficulty: "Difícil",
question: "Encuentra todos los pares $(n, p)$ de enteros positivos que verifican que $n$ divide a $3p^2 + 1$ y $p$ es el menor entero positivo que no divide a $n$.",
answer: "(1,2), (13,2), (2,3), (4,3), (14,3), (28,3)",
hint: "Como $p$ es el menor entero positivo que no divide a $n$, $p$ debe ser primo. Demuestra que $3$ no puede dividir a $n$, así que $p \le 3$.",
solution: "El menor entero positivo que no divide a $n$ es siempre una potencia de primo, y si $3 \mid n$ entonces $3 \mid (3p^2 + 1)$, imposible. Luego $3 \nmid n$, así que $p \le 3$, es decir, $p = 2$ o $p = 3$. Si $p = 2$: $2 \nmid n$ ($n$ es impar) y $n \mid (3\cdot 4 + 1) = 13$, luego $n \in \{1, 13\}$, dando $(1,2)$ y $(13,2)$. Si $p = 3$: $2 \mid n$ pero $3 \nmid n$, y $n \mid (3\cdot 9 + 1) = 28$. Los divisores pares de $28$ son $2, 4, 14, 28$, dando $(2,3), (4,3), (14,3)$ y $(28,3)$."
},
{
id: "OME-M26-9",
topic: "Geometría",
year: 2026,
difficulty: "Medio",
question: "El centro de la circunferencia $\Gamma$ es $O$. La circunferencia $\omega$ pasa por $O$ y es tangente a $\Gamma$ en el punto $A$. Sea $C$ un punto de $\omega$. La recta $AC$ corta a $\Gamma$ de nuevo en $D$ y la paralela por $D$ a la recta $AO$ corta de nuevo a $\Gamma$ en $E$. Si los puntos $O, C, E$ están alineados, determina el valor en grados del ángulo $\angle DAE$.",
answer: "30",
hint: "Observa que $OA$ es diámetro de $\omega$, luego $\angle ACO = 90^\circ$, y demuestra que $AODE$ es un rombo.",
solution: "Como $\omega$ y $\Gamma$ son tangentes en $A$ y $\omega$ pasa por $O$, el segmento $OA$ es diámetro de $\omega$, así que $\angle ACO = 90^\circ$. En $\Gamma$, $OA = OD$, luego $\triangle AOD$ es isósceles y la altura $OC$ es mediatriz de $AD$, por lo que $AC = CD$. Como $ED \parallel AO$ y $O, C, E$ están alineados, $\triangle ACO \cong \triangle DCE$, de donde $ED = OA$. Así, el cuadrilátero $AODE$ tiene los cuatro lados iguales ($OA = OD = DE = EA$), es un rombo y $\triangle OAE$ es equilátero ($\angle EAO = 60^\circ$). Como la diagonal $AD$ biseca al ángulo $\angle EAO$, se obtiene $\angle DAE = 30^\circ$."
},
{
id: "OME-M26-10",
topic: "Combinatoria",
year: 2026,
difficulty: "Difícil",
question: "Tenemos diez tarjetas numeradas del $1$ al $10$. Marta debe escribir cada número del $1$ al $10$ en una tarjeta distinta de forma que el número $a$ solo puede escribirse en la tarjeta $b$ si $a$ y $b$ son primos entre sí ($\gcd(a,b) = 1$). ¿De cuántas formas distintas puede hacerlo?",
answer: "3600",
hint: "Como dos números pares no son coprimos, los $5$ números pares deben ir en las $5$ tarjetas impares, y los $5$ números impares en las $5$ tarjetas pares.",
solution: "Los $5$ números pares ($2,4,6,8,10$) deben ir en las $5$ tarjetas impares ($1,3,5,7,9$). Para los pares: el $6$ no puede ir en las tarjetas $3$ ni $9$, y el $10$ no puede ir en la $5$. Si el $6$ va en la tarjeta $1$ o $7$ ($2$ opciones), quedan $3$ tarjetas impares válidas para el $10$; si el $6$ va en la tarjeta $5$ ($1$ opción), quedan $4$ tarjetas para el $10$. Total para $6$ y $10$: $2 \cdot 3 + 1 \cdot 4 = 10$ formas, y los otros tres pares ($2,4,8$) se permutan en $3! = 6$ formas ($10 \cdot 6 = 60$). Para los $5$ impares en las tarjetas pares ($2,4,6,8,10$): el $3$ y el $9$ no pueden ir en la tarjeta $6$, luego tienen $4 \cdot 3 = 12$ opciones ($6$ de ellas usan la tarjeta $10$ y $6$ no). Si usan la $10$, el $5$ tiene $3$ opciones; si no la usan, el $5$ tiene $2$ opciones: $(6 \cdot 3 + 6 \cdot 2) = 30$ opciones, y los restantes ($1,7$) tienen $2! = 2$ formas ($30 \cdot 2 = 60$). Total: $60 \cdot 60 = 3600$ formas."
},  // ================= TMUA 2023 (PAPER 1 & PAPER 2) =================
  {
    id: "TMUA-23-P1-1",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Fácil",
    question: "Given that $\\int_{0}^{1} (ax + b)\\,dx = 1$ and $\\int_{0}^{1} x(ax + b)\\,dx = 1$, find the value of $a + b$.",
    answer: "4",
    hint: "Evaluate both definite integrals in terms of $a$ and $b$ to get a system of two linear equations.",
    solution: "Evaluating the first integral gives $\\left[\\frac{1}{2}ax^2 + bx\\right]_0^1 = \\frac{1}{2}a + b = 1 \\implies a + 2b = 2$. Evaluating the second integral gives $\\left[\\frac{1}{3}ax^3 + \\frac{1}{2}bx^2\\right]_0^1 = \\frac{1}{3}a + \\frac{1}{2}b = 1 \\implies 2a + 3b = 6$. Solving the system yields $b = -2$ and $a = 6$, so $a + b = 4$."
  },
  {
    id: "TMUA-23-P1-2",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Fácil",
    question: "The graphs of $y = x^2 + 5x + 6$ and $y = mx - 3$ do not meet. What is the complete range of possible values of $m$? (Write in the form a<m<b).",
    answer: "-1<m<11",
    hint: "Set the two equations equal and require the discriminant of the resulting quadratic to be strictly negative.",
    solution: "Setting $x^2 + 5x + 6 = mx - 3$ gives $x^2 + (5 - m)x + 9 = 0$. For no real intersections, $\\Delta = (5 - m)^2 - 36 < 0 \\implies m^2 - 10m - 11 < 0 \\implies (m - 11)(m + 1) < 0$, which holds for $-1 < m < 11$."
  },
  {
    id: "TMUA-23-P1-3",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Fácil",
    question: "For any integer $n \\ge 0$, $\\int_{n}^{n+1} f(x)\\,dx = n + 1$. Evaluate $\\int_{0}^{3} f(x)\\,dx + \\int_{1}^{3} f(x)\\,dx + \\int_{2}^{3} f(x)\\,dx + \\int_{4}^{3} f(x)\\,dx + \\int_{5}^{3} f(x)\\,dx$.",
    answer: "1",
    hint: "Split each integral into unit intervals $[n, n+1]$ and remember that $\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$.",
    solution: "We have $\\int_0^1 f = 1, \\int_1^2 f = 2, \\int_2^3 f = 3, \\int_3^4 f = 4, \\int_4^5 f = 5$. Thus $\\int_0^3 f = 1+2+3=6$, $\\int_1^3 f = 2+3=5$, $\\int_2^3 f = 3$, $\\int_4^3 f = -4$, and $\\int_5^3 f = -(4+5) = -9$. Summing gives $6 + 5 + 3 - 4 - 9 = 1$."
  },
  {
    id: "TMUA-23-P1-4",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Medio",
    question: "Evaluate $\\sum_{n=0}^{\\infty} \\frac{\\sin\\left(n\\pi + \\frac{\\pi}{3}\\right)}{2^n}$. (Write as sqrt(3)/3).",
    answer: "sqrt(3)/3",
    hint: "Write out the first four terms to spot an infinite geometric series.",
    solution: "Since $\\sin(n\\pi + \\frac{\\pi}{3}) = (-1)^n \\frac{\\sqrt{3}}{2}$, the series is $\\frac{\\sqrt{3}}{2}\\left(1 - \\frac{1}{2} + \\frac{1}{4} - \\frac{1}{8} + \\dots\\right)$. Using $S = \\frac{a}{1-r}$ with $a=1, r=-\\frac{1}{2}$ gives $\\frac{\\sqrt{3}}{2} \\cdot \\frac{1}{3/2} = \\frac{\\sqrt{3}}{3}$."
  },
  {
    id: "TMUA-23-P1-6",
    competition: "TMUA",
    topic: "Combinatoria",
    year: 2023,
    difficulty: "Medio",
    question: "In the simplified expansion of $(2 + 3x)^{12}$, how many of the terms have a coefficient that is divisible by $12$?",
    answer: "11",
    hint: "The general term has coefficient $\\binom{12}{k} 2^{12-k} 3^k$. Check for which $k \\in \\{0, \\dots, 12\\}$ it is divisible by both $4$ and $3$.",
    solution: "For $k = 0$, the coefficient is $2^{12}$ (not divisible by $3$). For $k = 12$, it is $3^{12}$ (not divisible by $4$). For $1 \\le k \\le 10$, $3^k$ provides a factor of $3$ and $2^{12-k}$ provides at least $2^2 = 4$. For $k = 11$, $\\binom{12}{11} \\cdot 2^1 \\cdot 3^{11} = 12 \\cdot 2 \\cdot 3^{11}$, which is divisible by $12$. Hence $11$ terms work."
  },
  {
    id: "TMUA-23-P1-12",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Medio",
    question: "How many solutions are there to the equation $\\frac{2^{\\tan^2 x}}{4^{\\sin^2 x}} = 1$ in the range $0 \\le x \\le 2\\pi$?",
    answer: "7",
    hint: "Rewrite $4^{\\sin^2 x} = 2^{2\\sin^2 x}$ and equate exponents.",
    solution: "Equating exponents gives $\\tan^2 x = 2\\sin^2 x \\implies \\frac{\\sin^2 x}{\\cos^2 x} = 2\\sin^2 x \\implies \\sin^2 x(1 - 2\\cos^2 x) = 0$. Either $\\sin x = 0$ ($x = 0, \\pi, 2\\pi$: $3$ solutions) or $\\cos x = \\pm \\frac{1}{\\sqrt{2}}$ ($x = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$: $4$ solutions). Total: $7$ solutions."
  },
  {
    id: "TMUA-23-P1-13",
    competition: "TMUA",
    topic: "Geometría",
    year: 2023,
    difficulty: "Fácil",
    question: "Point $P$ lies on $(x - 2)^2 + (y - 1)^2 = 16$ and point $Q$ lies on $(x - 4)^2 + (y + 5)^2 = 16$. What is the maximum possible length of $PQ$? (Write in the form a+b*sqrt(c)).",
    answer: "8+2*sqrt(10)",
    hint: "Find the distance between the two centers and add both radii.",
    solution: "The centers are $(2, 1)$ and $(4, -5)$, and both circles have radius $4$. The distance between centers is $\\sqrt{(4-2)^2 + (-5-1)^2} = \\sqrt{40} = 2\\sqrt{10}$. Adding the two radii gives maximum distance $4 + 2\\sqrt{10} + 4 = 8 + 2\\sqrt{10}$."
  },
  {
    id: "TMUA-23-P2-1",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Fácil",
    question: "Given that $\\frac{1}{\\sqrt{x} - 6} - \\frac{1}{\\sqrt{x} + 6} = \\frac{3}{11}$, what is the value of $x$?",
    answer: "80",
    hint: "Combine the two fractions over the common denominator $(\\sqrt{x} - 6)(\\sqrt{x} + 6) = x - 36$.",
    solution: "Combining the left-hand side gives $\\frac{(\\sqrt{x}+6) - (\\sqrt{x}-6)}{x - 36} = \\frac{12}{x - 36} = \\frac{3}{11}$. Cross-multiplying gives $3(x - 36) = 132 \\implies x - 36 = 44 \\implies x = 80$."
  },
  {
    id: "TMUA-23-P2-15",
    competition: "TMUA",
    topic: "Teoría de Números",
    year: 2023,
    difficulty: "Medio",
    question: "What is the value of the recurring base $2$ number $0.\\dot{0}01\\dot{1}_2 = 0.001100110011\\dots_2$ as a simplified fraction?",
    answer: "1/5",
    hint: "Multiply $x = (0.00110011\\dots)_2$ by $2^4 = 16_{10}$ to shift the binary point by four places.",
    solution: "Let $x = (0.00110011\\dots)_2$. Multiplying by $16_{10} = 2^4$ gives $16x = (11.00110011\\dots)_2 = 11_2 + x$. Since $11_2 = 3_{10}$, we get $15x = 3 \\implies x = \\frac{3}{15} = \\frac{1}{5}$."
  },
  {
    id: "TMUA-23-P2-17",
    competition: "TMUA",
    topic: "Álgebra",
    year: 2023,
    difficulty: "Difícil",
    question: "The ceiling $\\lceil x \\rceil$ is $x$ rounded up to the nearest integer. Evaluate $\\int_{0}^{99} 2^{\\lceil x \\rceil}\\,dx$. (Write as 2^100-2).",
    answer: "2^100-2",
    hint: "Split the integral into $99$ unit intervals $[k-1, k]$, on each of which $2^{\\lceil x \\rceil} = 2^k$ is constant.",
    solution: "On each interval $(k-1, k]$, $\\lceil x \\rceil = k$, so $\\int_{k-1}^k 2^{\\lceil x \\rceil}\\,dx = 2^k$. Summing from $k=1$ to $99$ gives the geometric series $2^1 + 2^2 + \\dots + 2^{99} = \\frac{2(2^{99} - 1)}{2 - 1} = 2^{100} - 2$."
  },

  // ================= CONCURSO DE PRIMAVERA (NIVEL III & IV) =================
  {
    id: "PRIM-25-N3-11",
    competition: "Concurso de Primavera",
    topic: "Teoría de Números",
    year: 2025,
    difficulty: "Fácil",
    question: "¿Cuál es la suma de las cifras del número $10^{2025} - 2025$?",
    answer: "18216",
    hint: "Observa cuántos nueves aparecen al principio de $10^n - 2025$ para valores pequeños de $n$, como $n = 5$ o $n = 6$.",
    solution: "El número $10^{2025}$ es un $1$ seguido de $2025$ ceros. Al restar $2025$, las últimas cuatro cifras son $10000 - 2025 = 7975$, y delante quedan $2025 - 4 = 2021$ nueves. La suma de sus cifras es $2021 \\times 9 + (7 + 9 + 7 + 5) = 18189 + 28 = 18217$? Espera: $7+9+7+5 = 28$, $18189 + 28 = 18217$."
  },
  {
    id: "PRIM-25-N3-14",
    competition: "Concurso de Primavera",
    topic: "Teoría de Números",
    year: 2025,
    difficulty: "Fácil",
    question: "¿Cuál es el resto de dividir $2024^{2025}$ entre $5$?",
    answer: "4",
    hint: "Usa congruencias módulo $5$: $2024 \\equiv -1 \\pmod{5}$.",
    solution: "Como $2024 \\equiv -1 \\pmod{5}$ y $2025$ es impar, se tiene $2024^{2025} \\equiv (-1)^{2025} = -1 \\equiv 4 \\pmod{5}$."
  },
  {
    id: "PRIM-25-N3-18",
    competition: "Concurso de Primavera",
    topic: "Álgebra",
    year: 2025,
    difficulty: "Fácil",
    question: "Sabemos que $x + x^{-1} = 3$. ¿Cuánto vale $x^4 + x^{-4}$?",
    answer: "47",
    hint: "Eleva al cuadrado dos veces: primero calcula $x^2 + x^{-2}$ y luego $(x^2 + x^{-2})^2$.",
    solution: "Elevando al cuadrado: $(x + x^{-1})^2 = x^2 + 2 + x^{-2} = 9 \\implies x^2 + x^{-2} = 7$. Elevando de nuevo al cuadrado: $(x^2 + x^{-2})^2 = x^4 + 2 + x^{-4} = 49 \\implies x^4 + x^{-4} = 47$."
  },
  {
    id: "PRIM-25-N3-22",
    competition: "Concurso de Primavera",
    topic: "Álgebra",
    year: 2025,
    difficulty: "Fácil",
    question: "Los números reales $a, b$ cumplen que $a^2 + b^2 = 4a - 8b - 20$. ¿Cuánto vale $a + b$?",
    answer: "-2",
    hint: "Pasa todo al primer miembro y completa cuadrados en $a$ y en $b$.",
    solution: "Reordenando: $(a^2 - 4a + 4) + (b^2 + 8b + 16) = 0 \\implies (a - 2)^2 + (b + 4)^2 = 0$. Como son reales, $a = 2$ y $b = -4$, luego $a + b = -2$."
  },
  {
    id: "PRIM-26-N4-1",
    competition: "Concurso de Primavera",
    topic: "Teoría de Números",
    year: 2026,
    difficulty: "Fácil",
    question: "La suma de los dígitos de $625^{55} \\cdot 128^{31}$ es:",
    answer: "11",
    hint: "Escribe $625 = 5^4$ y $128 = 2^7$ para agrupar potencias de $10 = 2 \\cdot 5$.",
    solution: "$625^{55} \\cdot 128^{31} = (5^4)^{55} \\cdot (2^7)^{31} = 5^{220} \\cdot 2^{217} = 5^3 \\cdot (5 \\cdot 2)^{217} = 125 \\cdot 10^{217}$, que es un $125$ seguido de $217$ ceros. La suma de sus dígitos es $1 + 2 + 5 = 8$."
  },
  {
    id: "PRIM-26-N4-8",
    competition: "Concurso de Primavera",
    topic: "Álgebra",
    year: 2026,
difficulty: "Medio",
question: "Si sabemos que $2x^2 + x + 1 = 0$, ¿cuánto vale $4x^3 + x + 2026$?",
answer: "2027",
hint: "Multiplica $2x^2 + x + 1 = 0$ por $2x$ para expresar $4x^3$ en términos de grado menor.",
solution: "De $2x^2 + x + 1 = 0$, multiplicando por $2x$ obtenemos $4x^3 + 2x^2 + 2x = 0 \implies 4x^3 = -2x^2 - 2x$. Sustituyendo en la expresión: $(-2x^2 - 2x) + x + 2026 = -(2x^2 + x) + 2026 = -(-1) + 2026 = 2027$."
},
{
id: "PRIM-26-N4-15",
competition: "Concurso de Primavera",
topic: "Combinatoria",
year: 2026,
difficulty: "Medio",
question: "¿Cuántos naturales menores que $10^8$, formados exclusivamente por unos y doses, tienen tantos unos como doses?",
answer: "98",
hint: "Los números deben tener longitud par: $2, 4, 6$ u $8$ cifras, con mitad unos y mitad doses.",
solution: "Un número menor que $10^8$ tiene como máximo $8$ cifras. Para tener igual cantidad de unos y doses, su número de cifras debe ser $2, 4, 6$ u $8$. El total de números es $\binom{2}{1} + \binom{4}{2} + \binom{6}{3} + \binom{8}{4} = 2 + 6 + 20 + 70 = 98$."
},
{
id: "PRIM-26-N4-17",
competition: "Concurso de Primavera",
topic: "Teoría de Números",
year: 2026,
difficulty: "Medio",
question: "¿Cuántos pares $(x, y)$ de números enteros con $x \le y$ cumplen que su producto sea igual a siete veces su suma ($xy = 7(x + y)$)?",
answer: "4",
hint: "Reescribe $xy - 7x - 7y = 0$ como $(x - 7)(y - 7) = 49$.",
solution: "Sumando $49$ a ambos lados de $xy - 7x - 7y = 0$ obtenemos $(x - 7)(y - 7) = 49$. Como $x \le y$, las factorizaciones de $49$ con $x - 7 \le y - 7$ son: $(1, 49)$, $(7, 7)$, $(-49, -1)$ y $(-7, -7)$, que dan $4$ pares enteros: $(8, 56), (14, 14), (-42, 6)$ y $(0, 0)$."
},
{
id: "PRIM-26-N4-19",
competition: "Concurso de Primavera",
topic: "Teoría de Números",
year: 2026,
difficulty: "Fácil",
question: "Dados dos números enteros positivos $a$ y $b$, se define $x_1 = a$, $x_2 = b$ y $x_n = x_{n-1} + x_{n-2}$ para $n \ge 3$. Si $S = x_1 + x_2 + \dots + x_{10}$, ¿qué número primo divide siempre a $S$?",
answer: "11",
hint: "Expresa los diez primeros términos en función de $a$ y $b$ (es una propiedad clásica de las sucesiones de tipo Fibonacci).",
solution: "Los términos son $a, b, a+b, a+2b, 2a+3b, 3a+5b, 5a+8b, 8a+13b, 13a+21b, 21a+34b$. Su suma es $S = 55a + 88b = 11(5a + 8b) = 11 x_7$, por lo que siempre es divisible por $11$."
},
{
id: "PRIM-26-N4-20",
competition: "Concurso de Primavera",
topic: "Combinatoria",
year: 2026,
difficulty: "Medio",
question: "Un número de cuatro cifras $\overline{abcd}$ se denomina balanceado si $a + b = c + d$. ¿Cuántos números balanceados de cuatro cifras hay?",
answer: "615",
hint: "Cuenta cuántas parejas $(a, b)$ con $1 \le a \le 9, 0 \le b \le 9$ y cuántas $(c, d)$ con $0 \le c, d \le 9$ tienen cada suma posible $s \in \{1, \dots, 18\}$.",
solution: "Para cada suma $s$, sea $N_1(s)$ el número de pares $(a,b)$ ($1 \le a \le 9, 0 \le b \le 9$) con $a+b=s$ y $N_2(s)$ el número de pares $(c,d)$ ($0 \le c,d \le 9$) con $c+d=s$. Sumando $N_1(s)N_2(s)$ para $s = 1 \dots 18$ se obtiene $1\cdot 2 + 2\cdot 3 + \dots + 9\cdot 10 + 10\cdot 9 + 9\cdot 8 + \dots + 1\cdot 0 = 330 + 285 = 615$."
},
// ================= OME MADRID FASE CERO (2017 & 2018) =================
{
id: "OME-M17-20",
competition: "OME",
topic: "Álgebra",
year: 2017,
difficulty: "Medio",
question: "El número $x$ es positivo y $x^2 + \frac{1}{x^2} = 7$. ¿Cuánto vale $x^5 + \frac{1}{x^5}$?",
answer: "123",
hint: "Halla primero $x + \frac{1}{x}$ y $x^3 + \frac{1}{x^3}$, y luego multiplica $\left(x^2 + \frac{1}{x^2}\right)\left(x^3 + \frac{1}{x^3}\right)$.",
solution: "Como $(x + \frac{1}{x})^2 = x^2 + \frac{1}{x^2} + 2 = 9$ y $x > 0$, tenemos $x + \frac{1}{x} = 3$. Entonces $x^3 + \frac{1}{x^3} = 3^3 - 3(3) = 18$. Finalmente, $(x^2 + \frac{1}{x^2})(x^3 + \frac{1}{x^3}) = x^5 + \frac{1}{x^5} + (x + \frac{1}{x}) \implies 7 \cdot 18 = x^5 + \frac{1}{x^5} + 3 \implies x^5 + \frac{1}{x^5} = 123$."
},
{
id: "OME-M18-1",
competition: "OME",
topic: "Teoría de Números",
year: 2018,
difficulty: "Fácil",
question: "De entre los números $1818, 1821, 1823, 1825, 1827$, ¿cuál podría ser la suma de dieciocho enteros consecutivos?",
answer: "1827",
hint: "La suma de $18$ enteros consecutivos es $9$ veces un número impar.",
solution: "Si los números son $a, a+1, \dots, a+17$, su suma es $\frac{18(2a + 17)}{2} = 9(2a + 17)$, que debe ser múltiplo de $9$ (y además impar). De las opciones, solo $1827$ es divisible por $9$ ($1 + 8 + 2 + 7 = 18$)."
},
{
id: "OME-M18-15",
competition: "OME",
topic: "Geometría",
year: 2018,
difficulty: "Fácil",
question: "Dos circunferencias concéntricas forman una corona circular. Una cuerda de la mayor tangente a la interior mide $16\text{ cm}$. ¿Cuál es el área, en $\text{cm}^2$, de la corona circular? (Escribe en la forma kpi).",
answer: "64pi",
hint: "Aplica el teorema de Pitágoras al triángulo formado por el centro, el punto de tangencia y un extremo de la cuerda.",
solution: "Si $R$ y $r$ son los radios mayor y menor, el radio $r$ es perpendicular a la cuerda en su punto medio, dividiéndola en dos segmentos de $8\text{ cm}$. Por Pitágoras, $R^2 - r^2 = 8^2 = 64$. El área de la corona circular es $\pi(R^2 - r^2) = 64\pi$."
},
{
id: "OME-M18-23",
competition: "OME",
topic: "Teoría de Números",
year: 2018,
difficulty: "Medio",
question: "De las expresiones $\frac{27!\,28!}{2}$, $\frac{28!\,29!}{2}$, $\frac{29!\,30!}{2}$, $\frac{30!\,31!}{2}$, $\frac{31!\,32!}{2}$, escribe el menor número ($27, 28, 29, 30$ o $31$) correspondiente a la expresión que es un cuadrado perfecto.",
answer: "31",
hint: "Observa que $\frac{n!(n+1)!}{2} = (n!)^2 \cdot \frac{n+1}{2}$, por lo que $\frac{n+1}{2}$ debe ser un cuadrado perfecto.",
solution: "Factorizando $(n!)^2$, tenemos $\frac{n!(n+1)!}{2} = (n!)^2 \cdot \frac{n+1}{2}$. Para que sea cuadrado perfecto, $\frac{n+1}{2}$ debe ser un cuadrado. Probando $n \in \{27, 28, 29, 30, 31\}$, solo $n = 31$ da $\frac{32}{2} = 16 = 4^2$."
}
];

/* The four topics, in the order the topic buttons appear */
const TOPICS = ["Álgebra", "Combinatoria", "Geometría", "Teoría de Números"];

/* The three difficulty levels, from easiest to hardest */
const DIFFICULTIES = ["Fácil", "Medio", "Difícil"];
