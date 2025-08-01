document.addEventListener('DOMContentLoaded', function() {
  let index = 0;
  let answered = false;
  let correctCount = 0;
  let selectedType = null;
  let selectedExerciseIndex = null;
  let steps = [];
  let userAnswers = [];
  let currentView = 'home';
  
  // Variables adicionales para las nuevas funcionalidades
  let timePerStep = [];
  let hintsUsed = 0;
  let startTime = Date.now();

  const exercisesByType = {
    primera: [
      {
        name: "\\( \\int_3^{\\infty} \\frac{1}{x^4} dx \\)",
        description: "Integral impropia con límite superior infinito",
        steps: [
          {
            title: "Paso 1: Definición de la integral impropia",
            question: "¿Cómo se reescribe esta integral impropia \\( \\int_3^{\\infty} \\frac{1}{x^4} dx \\)?",
            options: [
              { text: "\\( \\int_3^{\\infty} \\frac{1}{x^4} dx = \\lim\\limits_{b \\to 0^-} \\int_3^b \\frac{1}{x^4} dx \\)", correct: false },
              { text: "\\( \\int_3^{\\infty} \\frac{1}{x^4} dx = \\lim\\limits_{b \\to -\\infty} \\int_0^b \\frac{1}{x^4} dx \\)", correct: false },
              { text: "\\( \\int_3^{\\infty} \\frac{1}{x^4} dx = \\lim\\limits_{b \\to \\infty} \\int_3^b \\frac{1}{x^4} dx \\)", correct: true }
            ],
            explanation: "Correcto: Así se define una integral impropia con límite superior infinito.",
            hint: "En una integral impropia con límite superior infinito, reemplaza \\(\\infty\\) por una variable \\(b\\) que tiende a \\(\\infty\\)."
          },
          {
            title: "Paso 2: Antiderivada",
            question: "¿Cuál es la antiderivada de \\( \\frac{1}{x^4} \\)?",
            options: [
              { text: "\\( \\int \\frac{1}{x^4} dx = -\\frac{1}{3x^3} + C \\)", correct: true },
              { text: "\\( \\int \\frac{1}{x^4} dx = \\frac{1}{4x^4} + C \\)", correct: false },
              { text: "\\( \\int \\frac{1}{x^4} dx = -\\frac{1}{4x^4} + C \\)", correct: false }
            ],
            explanation: "La antiderivada de \\( x^{-4} \\) es \\( \\frac{x^{-3}}{-3} = -\\frac{1}{3x^3} \\).",
            hint: "Usa la regla de potencias: \\( \\int x^n dx = \\frac{x^{n+1}}{n+1} + C \\) donde \\(n = -4\\)."
          },
          {
            title: "Paso 3: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_3^b \\frac{1}{x^4} dx \\)?",
            options: [
              { text: "\\( \\left[ -\\frac{1}{3x^3} \\right]_3^b = -\\frac{1}{3b^3} + \\frac{1}{81} \\)", correct: true },
              { text: "\\( \\left[ -\\frac{1}{3x^3} \\right]_3^b = -\\frac{1}{3b^3} - \\frac{1}{81} \\)", correct: false },
              { text: "\\( \\left[ -\\frac{1}{3x^3} \\right]_3^b = \\frac{1}{3b^3} - \\frac{1}{81} \\)", correct: false }
            ],
            explanation: "Se evalúa la antiderivada en \\( b \\) y en 3: \\( -\\frac{1}{3b^3} - (-\\frac{1}{3 \\cdot 27}) = -\\frac{1}{3b^3} + \\frac{1}{81} \\).",
            hint: "Aplica el teorema fundamental: \\( F(b) - F(3) \\), donde \\(F(3) = -\\frac{1}{3(3)^3} = -\\frac{1}{81}\\)."
          },
          {
            title: "Paso 4: Análisis del límite",
            question: "¿Qué sucede con \\( -\\frac{1}{3b^3} \\) cuando \\( b \\to \\infty \\)?",
            options: [
              { text: "\\( \\lim_{b \\to \\infty} \\left(-\\frac{1}{3b^3}\\right) = 0 \\)", correct: true },
              { text: "\\( \\lim_{b \\to \\infty} \\left(-\\frac{1}{3b^3}\\right) = -\\infty \\)", correct: false },
              { text: "\\( \\lim_{b \\to \\infty} \\left(-\\frac{1}{3b^3}\\right) = \\frac{1}{3} \\)", correct: false }
            ],
            explanation: "Cuando \\( b \\to \\infty \\), el término \\( \\frac{1}{b^3} \\) tiende a 0.",
            hint: "Si \\(b\\) crece sin límite, entonces \\(\\frac{1}{b^3}\\) se acerca a cero."
          },
          {
            title: "Paso 5: Resultado final",
            question: "¿Cuál es el valor final de la integral impropia?",
            options: [
              { text: "\\( \\lim_{b \\to \\infty} \\left( -\\frac{1}{3b^3} + \\frac{1}{81} \\right) = \\frac{1}{81} \\)", correct: true },
              { text: "\\( \\lim_{b \\to \\infty} \\left( -\\frac{1}{3b^3} + \\frac{1}{81} \\right) = 0 \\)", correct: false },
              { text: "\\( \\lim_{b \\to \\infty} \\left( -\\frac{1}{3b^3} + \\frac{1}{81} \\right) = \\infty \\)", correct: false }
            ],
            explanation: "Al tomar el límite cuando \\( b \\to \\infty \\), el término \\( -\\frac{1}{3b^3} \\) tiende a 0 y queda \\( \\frac{1}{81} \\).",
            hint: "Sustituye el resultado del paso anterior: \\(0 + \\frac{1}{81} = \\frac{1}{81}\\)."
          }
        ]
      },
      {
        name: "\\( \\int_{-\\infty}^0 e^{2x} dx \\)",
        description: "Integral impropia con límite inferior infinito",
        steps: [
          {
            title: "Paso 1: Clasificación de la integral",
            question: "¿Qué tipo de integral es \\( \\int_{-\\infty}^0 e^{2x} dx \\)?",
            options: [
              { text: "Es una integral impropia de segunda especie, porque la función presenta una discontinuidad.", correct: false },
              { text: "Es una integral propia, ya que tiene límites definidos.", correct: false },
              { text: "Es una integral impropia de primera especie, porque el límite inferior es infinito.", correct: true }
            ],
            explanation: "Correcto: El intervalo de integración es \\((-\\infty, 0]\\).",
            hint: "Observa los límites de integración: ¿alguno es infinito?"
          },
          {
            title: "Paso 2: Definición de la integral impropia",
            question: "¿Cómo se reescribe esta integral impropia \\( \\int_{-\\infty}^0 e^{2x} dx \\)?",
            options: [
              { text: "\\( \\int_{-\\infty}^0 e^{2x} dx = \\lim\\limits_{a \\to 0^-} \\int_a^0 e^{2x} dx \\)", correct: false },
              { text: "\\( \\int_{-\\infty}^0 e^{2x} dx = \\lim\\limits_{a \\to -\\infty} \\int_0^a e^{2x} dx \\)", correct: false },
              { text: "\\( \\int_{-\\infty}^0 e^{2x} dx = \\lim\\limits_{a \\to -\\infty} \\int_a^0 e^{2x} dx \\)", correct: true }
            ],
            explanation: "Correcto: Así se define una integral impropia con límite inferior infinito.",
            hint: "El límite inferior se reemplaza por una variable \\(a\\) que tiende a \\(-\\infty\\)."
          },
          {
            title: "Paso 3: Primitiva de la función",
            question: "¿Cuál es la primitiva de \\(e^{2x}\\)?",
            options: [
              { text: "\\( \\int e^{2x} dx = 2e^{2x} + C \\)", correct: false },
              { text: "\\( \\int e^{2x} dx = \\frac{1}{2} e^{2x} + C \\)", correct: true },
              { text: "\\( \\int e^{2x} dx = e^x + C \\)", correct: false }
            ],
            explanation: "Correcto: Por la regla \\( \\int e^{ax}dx = \\frac{1}{a}e^{ax} + C \\).",
            hint: "Recuerda que al integrar \\(e^{ax}\\), se divide por el coeficiente \\(a\\)."
          },
          {
            title: "Paso 4: Evaluación de la integral definida",
            question: "¿Cómo se evalúa \\( \\int_a^0 e^{2x} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[ \\frac{1}{2}e^{2x} \\right]_a^0 = \\frac{1}{2}e^a - \\frac{1}{2} \\)", correct: false },
              { text: "\\( \\left[ \\frac{1}{2}e^{2x} \\right]_a^0 = \\frac{1}{2} - \\frac{1}{2}e^{2a} \\)", correct: true },
              { text: "\\( \\left[ \\frac{1}{2}e^{2x} \\right]_a^0 = \\frac{1}{2}e^{2a} - \\frac{1}{2}e^0 \\)", correct: false }
            ],
            explanation: "Correcto: Se evalúa como \\(F(0) - F(a) = \\frac{1}{2}e^0 - \\frac{1}{2}e^{2a} = \\frac{1}{2} - \\frac{1}{2}e^{2a}\\).",
            hint: "Usa la regla fundamental: \\(F(b) - F(a)\\). Recuerda que \\(e^0 = 1\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(e^{2a}\\) cuando \\(a \\to -\\infty\\)?",
            options: [
              { text: "Tiende a 0.", correct: true },
              { text: "Tiende a infinito.", correct: false },
              { text: "Oscila entre 0 y 1.", correct: false }
            ],
            explanation: "Correcto: La exponencial decrece rápidamente hacia cero cuando el exponente tiende a \\(-\\infty\\).",
            hint: "Piensa en el gráfico de \\(e^x\\) cuando \\(x \\to -\\infty\\)."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Qué se concluye sobre la convergencia de la integral?",
            options: [
              { text: "La integral diverge porque uno de los extremos es infinito.", correct: false },
              { text: "La integral converge a \\(\\frac{1}{2}\\).", correct: true },
              { text: "La integral no converge porque \\(e^{2x}\\) es infinita.", correct: false }
            ],
            explanation: "Correcto: El límite existe y da valor finito \\(\\frac{1}{2}\\), por lo tanto la integral converge.",
            hint: "Observa el resultado del límite: ¿da un número real? \\(\\frac{1}{2} - 0 = \\frac{1}{2}\\)."
          }
        ]
      },
      {
        name: "\\( \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx \\)",
        description: "Integral impropia de primera especie - límites infinitos",
        steps: [
          {
            title: "Paso 1: Definición de la integral impropia",
            question: "¿Cómo se reescribe esta integral impropia \\( \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx \\)?",
            options: [
              { text: "\\( \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx = \\lim\\limits_{a \\to -\\infty} \\int_a^0 \\frac{1}{1+x^2} dx + \\lim\\limits_{b \\to \\infty} \\int_0^b \\frac{1}{1+x^2} dx \\)", correct: true },
              { text: "\\( \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx = \\lim\\limits_{c \\ to \\infty} \\int_{-c}^c \\frac{1}{1+x^2} dx \\)", correct: false },
              { text: "\\( \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx = \\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2} dx \\) (es propia)", correct: false }
            ],
            explanation: "Correcto: Se debe dividir en dos integrales, una para cada límite infinito.",
            hint: "Cuando ambos límites son infinitos, se divide la integral en un punto conveniente."
          },
          {
            title: "Paso 2: Clasificación del tipo",
            question: "¿Por qué es de primera especie esta integral?",
            options: [
              { text: "Porque la función tiene discontinuidades.", correct: false },
              { text: "Porque ambos límites de integración son infinitos.", correct: true },
              { text: "Porque combina discontinuidades e infinito.", correct: false }
            ],
            explanation: "Correcto: Solo tiene límites infinitos, la función \\(\\frac{1}{1+x^2}\\) es continua en todo \\(\\mathbb{R}\\).",
            hint: "Revisa si \\(\\frac{1}{1+x^2}\\) tiene discontinuidades en algún punto real."
          },
          {
            title: "Paso 3: Primitiva de la función",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{1+x^2}\\)?",
            options: [
              { text: "\\( \\int \\frac{1}{1+x^2} dx = \\arctan(x) + C \\)", correct: true },
              { text: "\\( \\int \\frac{1}{1+x^2} dx = \\ln(1+x^2) + C \\)", correct: false },
              { text: "\\( \\int \\frac{1}{1+x^2} dx = \\frac{x}{1+x^2} + C \\)", correct: false }
            ],
            explanation: "Correcto: Esta es una primitiva fundamental que debe memorizar.",
            hint: "Recuerda las primitivas trigonométricas inversas básicas."
          },
          {
            title: "Paso 4: Evaluación de la primera parte",
            question: "¿Cómo se evalúa \\( \\int_a^0 \\frac{1}{1+x^2} dx \\)?",
            options: [
              { text: "\\( [\\arctan(x)]_a^0 = \\arctan(0) - \\arctan(a) = 0 - \\arctan(a) \\)", correct: true },
              { text: "\\( [\\arctan(x)]_a^0 = \\arctan(a) - \\arctan(0) = \\arctan(a) \\)", correct: false },
              { text: "\\( [\\arctan(x)]_a^0 = \\arctan(0) + \\arctan(a) = \\arctan(a) \\)", correct: false }
            ],
            explanation: "Correcto: Se evalúa la primitiva en los extremos según el teorema fundamental.",
            hint: "Recuerda que \\(\\arctan(0) = 0\\)."
          },
          {
            title: "Paso 5: Límite cuando \\(a \\to -\\infty\\)",
            question: "¿Qué sucede con \\(\\arctan(a)\\) cuando \\(a \\to -\\infty\\)?",
            options: [
              { text: "Tiende a \\(-\\frac{\\pi}{2}\\).", correct: true },
              { text: "Tiende a \\(\\frac{\\pi}{2}\\).", correct: false },
              { text: "Tiende a \\(0\\).", correct: false }
            ],
            explanation: "Correcto: El rango de \\(\\arctan\\) es \\((-\\frac{\\pi}{2}, \\frac{\\pi}{2})\\).",
            hint: "Piensa en el comportamiento de \\(\\arctan(x)\\) para valores muy negativos."
          },
          {
            title: "Paso 6: Resultado final",
            question: "¿Cuál es el valor de la integral completa?",
            options: [
              { text: "\\( \\pi \\)", correct: true },
              { text: "\\( \\frac{\\pi}{2} \\)", correct: false },
              { text: "\\( 2\\pi \\)", correct: false }
            ],
            explanation: "Correcto: La suma de ambas partes da \\(\\frac{\\pi}{2} + \\frac{\\pi}{2} = \\pi\\).",
            hint: "Suma los resultados de ambas integrales: primera parte + segunda parte."
          }
        ]
      },
      {
        name: "\\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx \\)",
        description: "Integral impropia de primera especie - ejemplo de divergencia",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx \\)?",
            options: [
              { text: "Impropia de primera especie.", correct: true },
              { text: "Impropia de segunda especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: el límite superior es infinito.",
            hint: "Observa si algún extremo es infinito."
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define formalmente la integral impropia \\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx \\)?",
            options: [
              { text: "\\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx = \\lim\\limits_{b \\to \\infty} \\int_1^b \\frac{x}{x^2+1} dx \\)", correct: true },
              { text: "\\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx = \\lim\\limits_{a \\to 1^+} \\int_a^{\\infty} \\frac{x}{x^2+1} dx \\)", correct: false },
              { text: "\\( \\int_1^{\\infty} \\frac{x}{x^2+1} dx = \\lim\\limits_{b \\to \\infty} \\int_0^b \\frac{x}{x^2+1} dx \\)", correct: false }
            ],
            explanation: "Correcto: así se evalúa un límite infinito en el superior.",
            hint: "El límite superior es el infinito, el inferior es regular."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{x}{x^2+1}\\)?",
            options: [
              { text: "\\( \\frac{1}{2} \\ln |x^2+1| + C \\)", correct: true },
              { text: "\\( \\ln |x^2+1| + C \\)", correct: false },
              { text: "\\( 2x + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u = x^2+1\\).",
            hint: "Prueba \\(u = x^2+1\\), \\(du = 2x dx\\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_1^b \\frac{x}{x^2+1} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[\\frac{1}{2} \\ln |x^2+1| \\right]_1^b = \\frac{1}{2} \\ln |b^2+1| - \\frac{1}{2} \\ln 2 \\)", correct: true },
              { text: "\\( \\left[\\frac{1}{2} \\ln |x^2+1| \\right]_1^b = \\frac{1}{2} \\ln |b^2+1| + \\frac{1}{2} \\ln 2 \\)", correct: false },
              { text: "\\( \\left[\\ln |x^2+1| \\right]_1^b = \\ln |b^2+1| - \\ln 2 \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa la primitiva en los extremos.",
            hint: "Siempre es \\(F(b) - F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(\\frac{1}{2} \\ln |b^2+1|\\) cuando \\(b \\to \\infty\\)?",
            options: [
              { text: "Tiende a infinito.", correct: true },
              { text: "Tiende a cero.", correct: false },
              { text: "Tiende a un número finito.", correct: false }
            ],
            explanation: "Correcto: el logaritmo crece, su mitad también.",
            hint: "¿Qué pasa con \\(\\ln x\\) cuando \\(x\\) es muy grande?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Converge porque la primitiva existe.", correct: false },
              { text: "Diverge porque el límite tiende a infinito.", correct: true },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: el resultado final no es finito.",
            hint: "El resultado final del límite determina la convergencia."
          }
        ]
      },
      {
        name: "\\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx \\)",
        description: "Integral impropia de primera especie - divergencia logarítmica",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx \\)?",
            options: [
              { text: "Impropia de primera especie.", correct: true },
              { text: "Impropia de segunda especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: el límite superior es infinito.",
            hint: "Observa si algún extremo es infinito."
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define formalmente la integral impropia \\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx \\)?",
            options: [
              { text: "\\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx = \\lim\\limits_{b \\to \\infty} \\int_2^b \\frac{\\ln x}{x} dx \\)", correct: true },
              { text: "\\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx = \\lim\\limits_{a \\to 2^+} \\int_a^{\\infty} \\frac{\\ln x}{x} dx \\)", correct: false },
              { text: "\\( \\int_2^{\\infty} \\frac{\\ln x}{x} dx = \\lim\\limits_{b \\to \\infty} \\int_0^b \\frac{\\ln x}{x} dx \\)", correct: false }
            ],
            explanation: "Correcto: así se evalúa un límite infinito en el superior.",
            hint: "El límite superior es el infinito, el inferior es regular."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{\\ln x}{x}\\)?",
            options: [
              { text: "\\( \\frac{(\\ln x)^2}{2} + C \\)", correct: true },
              { text: "\\( (\\ln x)^2 + C \\)", correct: false },
              { text: "\\( 2\\ln x + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u = \\ln x\\).",
            hint: "Prueba \\(u = \\ln x\\), \\(du = \\frac{1}{x}dx\\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_2^b \\frac{\\ln x}{x} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[\\frac{(\\ln x)^2}{2}\\right]_2^b = \\frac{(\\ln b)^2}{2} - \\frac{(\\ln 2)^2}{2} \\)", correct: true },
              { text: "\\( \\left[\\frac{(\\ln x)^2}{2}\\right]_2^b = \\frac{(\\ln b)^2}{2} + \\frac{(\\ln 2)^2}{2} \\)", correct: false },
              { text: "\\( \\left[(\\ln x)^2\\right]_2^b = (\\ln b)^2 - (\\ln 2)^2 \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa la primitiva en los extremos.",
            hint: "Siempre es \\(F(b) - F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(\\frac{(\\ln b)^2}{2}\\) cuando \\(b \\to \\infty\\)?",
            options: [
              { text: "Tiende a infinito.", correct: true },
              { text: "Tiende a cero.", correct: false },
              { text: "Tiende a un número finito.", correct: false }
            ],
            explanation: "Correcto: el logaritmo crece, su cuadrado también.",
            hint: "¿Qué pasa con \\((\\ln x)^2\\) cuando \\(x\\) es muy grande?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Converge porque la primitiva existe.", correct: false },
              { text: "Diverge porque el límite tiende a infinito.", correct: true },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: el resultado final no es finito.",
            hint: "El resultado final del límite determina la convergencia."
          }
        ]
      },
      {
        name: "\\( \\int_0^{\\infty} x e^{-x^2} dx \\)",
        description: "Integral impropia de primera especie - convergencia exponencial",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\infty} x e^{-x^2} dx \\)?",
            options: [
              { text: "Impropia de primera especie.", correct: true },
              { text: "Impropia de segunda especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: uno de los límites es infinito y la función es continua en \\([0, +\\infty)\\).",
            hint: "¿El límite superior es infinito o hay alguna discontinuidad?"
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define formalmente la integral impropia \\( \\int_0^{\\infty} x e^{-x^2} dx \\)?",
            options: [
              { text: "\\( \\int_0^{\\infty} x e^{-x^2} dx = \\lim\\limits_{b \\to \\infty} \\int_0^b x e^{-x^2} dx \\)", correct: true },
              { text: "\\( \\int_0^{\\infty} x e^{-x^2} dx = \\lim\\limits_{a \\to 0^+} \\int_a^{\\infty} x e^{-x^2} dx \\)", correct: false },
              { text: "\\( \\int_0^{\\infty} x e^{-x^2} dx = \\lim\\limits_{b \\to \\infty} \\int_1^b x e^{-x^2} dx \\)", correct: false }
            ],
            explanation: "Correcto: así se evalúa un límite infinito en el superior.",
            hint: "El límite superior es el infinito, el inferior es regular."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(x e^{-x^2}\\)?",
            options: [
              { text: "\\( -\\frac{1}{2} e^{-x^2} + C \\)", correct: true },
              { text: "\\( e^{-x^2} + C \\)", correct: false },
              { text: "\\( -e^{-x^2} + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u = -x^2\\).",
            hint: "Prueba \\(u = -x^2\\), \\(du = -2x dx\\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_0^b x e^{-x^2} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[-\\frac{1}{2}e^{-x^2}\\right]_0^b = -\\frac{1}{2}e^{-b^2} + \\frac{1}{2}e^{-0^2} \\)", correct: true },
              { text: "\\( \\left[-\\frac{1}{2}e^{-x^2}\\right]_0^b = -\\frac{1}{2}e^{-b^2} - \\frac{1}{2}e^{-0^2} \\)", correct: false },
              { text: "\\( \\left[-\\frac{1}{2}e^{-x^2}\\right]_0^b = \\frac{1}{2}e^{-b^2} - \\frac{1}{2}e^{-0^2} \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa la primitiva en los extremos.",
            hint: "Siempre es \\(F(b) - F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(e^{-b^2}\\) cuando \\(b \\to \\infty\\)?",
            options: [
              { text: "Tiende a \\(0\\).", correct: true },
              { text: "Tiende a \\(1\\).", correct: false },
              { text: "Tiende a infinito.", correct: false }
            ],
            explanation: "Correcto: la exponencial negativa decae muy rápido.",
            hint: "¿Qué pasa con \\(e^{-x}\\) cuando \\(x\\) crece mucho?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Converge y vale \\(\\frac{1}{2}\\).", correct: true },
              { text: "Diverge porque \\(e^{-b^2}\\) se va a infinito.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: el límite existe y es finito.",
            hint: "Calcula el valor final usando el límite."
          }
        ]
      },
    ],
     segunda: [
      {
        name: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx \\)",
        description: "Integral impropia de segunda especie - discontinuidad en x=0",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx \\)?",
            options: [
              { text: "Integral de primera especie porque el límite superior es finito.", correct: false },
              { text: "Integral impropia de segunda especie por discontinuidad en \\(x=0\\).", correct: true },
              { text: "Integral propia porque los extremos son finitos.", correct: false }
            ],
            explanation: "Correcto: \\(\\frac{1}{\\sqrt{x}}\\) no está definida en \\(x=0\\).",
            hint: "Revisa si la función es continua en todo el intervalo."
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define esta integral impropia \\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx \\)?",
            options: [
              { text: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx = \\lim\\limits_{a \\to 0^+} \\int_0^a \\frac{1}{\\sqrt{x}} dx \\)", correct: false },
              { text: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx = \\lim\\limits_{a \\to 0^+} \\int_a^1 \\frac{1}{\\sqrt{x}} dx \\)", correct: true },
              { text: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx = \\lim\\limits_{a \\to 1^-} \\int_a^1 \\frac{1}{\\sqrt{x}} dx \\)", correct: false }
            ],
            explanation: "Correcto: Se reemplaza el límite problemático inferior.",
            hint: "El problema está donde la función no está definida."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{\\sqrt{x}}\\)?",
            options: [
              { text: "\\( \\int x^{-1/2}dx = \\frac{x^{1/2}}{1/2} + C = 2\\sqrt{x} + C \\)", correct: true },
              { text: "\\( \\int x^{-1/2}dx = \\ln x + C \\)", correct: false },
              { text: "\\( \\int x^{-1/2}dx = -2\\sqrt{x} + C \\)", correct: false }
            ],
            explanation: "Correcto: Aplicamos regla de potencia.",
            hint: "Usa la regla \\( \\int x^n dx = \\frac{x^{n+1}}{n+1} \\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa \\( \\int_a^1 \\frac{1}{\\sqrt{x}} dx \\) usando la primitiva?",
            options: [
              { text: "\\( 2\\sqrt{x}|_a^1 = 2\\sqrt{1} - 2\\sqrt{a} \\)", correct: true },
              { text: "\\( 2a - 2 \\)", correct: false },
              { text: "\\( \\frac{1}{2\\sqrt{a}} \\)", correct: false }
            ],
            explanation: "Correcto: \\(F(1) - F(a)\\) con \\(F(x) = 2\\sqrt{x}\\).",
            hint: "Evalúa \\(2\\sqrt{1} - 2\\sqrt{a}\\) y analiza el comportamiento."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(\\sqrt{a}\\) cuando \\(a \\to 0^+\\)?",
            options: [
              { text: "Tiende a \\(\\infty\\)", correct: false },
              { text: "Tiende a \\(0\\)", correct: true },
              { text: "Tiende a \\(1\\)", correct: false }
            ],
            explanation: "Correcto: La raíz de un número pequeño también es pequeña.",
            hint: "Evalúa \\(\\sqrt{0.01}\\) como ejemplo."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Diverge porque el límite inferior es 0.", correct: false },
              { text: "Converge a 2 porque el límite existe y es finito.", correct: true },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: \\(2 - 0 = 2\\).",
            hint: "Calcula el límite completo: \\(2\\sqrt{1} - 2\\sqrt{a}\\) con \\(a \\to 0^+\\)."
          }
        ]
      },
      {
        name: "\\( \\int_0^2 \\frac{1}{(x-2)^3} dx \\)",
        description: "Integral impropia de segunda especie - discontinuidad en x=2",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^2 \\frac{1}{(x-2)^3} dx \\)?",
            options: [
              { text: "Integral impropia de segunda especie por discontinuidad en \\(x=2\\).", correct: true },
              { text: "Integral de primera especie porque uno de los extremos es infinito.", correct: false },
              { text: "Integral propia porque los extremos están definidos.", correct: false }
            ],
            explanation: "Correcto: la función diverge en el extremo superior.",
            hint: "Revisa si la función tiene discontinuidades en los extremos."
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se reescribe esta integral impropia \\( \\int_0^2 \\frac{1}{(x-2)^3} dx \\)?",
            options: [
              { text: "\\( \\int_0^2 \\frac{1}{(x-2)^3} dx = \\lim\\limits_{b \\to 2^-} \\int_0^b \\frac{1}{(x-2)^3} dx \\)", correct: true },
              { text: "\\( \\int_0^2 \\frac{1}{(x-2)^3} dx = \\lim\\limits_{b \\to 0^+} \\int_b^2 \\frac{1}{(x-2)^3} dx \\)", correct: false },
              { text: "\\( \\int_0^2 \\frac{1}{(x-2)^3} dx = \\lim\\limits_{a \\to -\\infty} \\int_a^2 \\frac{1}{(x-2)^3} dx \\)", correct: false }
            ],
            explanation: "Correcto: se aproxima por la izquierda al punto problemático.",
            hint: "¿Dónde está la discontinuidad? ¿En el extremo superior o inferior?"
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{(x-2)^3}\\)?",
            options: [
              { text: "\\( \\int (x-2)^{-3} dx = -\\frac{1}{2(x-2)^2} + C \\)", correct: true },
              { text: "\\( \\int (x-2)^{-3} dx = \\frac{1}{-3(x-2)^3} + C \\)", correct: false },
              { text: "\\( \\int (x-2)^{-3} dx = \\ln|x-2| + C \\)", correct: false }
            ],
            explanation: "Correcto: regla de potencia con cambio de variable.",
            hint: "Usa \\(n = -3\\) en la fórmula \\( \\int u^n du = \\frac{u^{n+1}}{n+1} + C \\)"
          },
          {
            title: "Paso 4: Evaluación de \\( \\int_0^b \\frac{1}{(x-2)^3} dx \\) usando la primitiva",
            question: "¿Cómo se evalúa \\( \\int_0^b \\frac{1}{(x-2)^3} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[-\\frac{1}{2(x-2)^2}\\right]_0^b = -\\frac{1}{2(b-2)^2} + \\frac{1}{2(0-2)^2} \\)", correct: true },
              { text: "\\( \\left[-\\frac{1}{2(x-2)^2}\\right]_0^b = -\\frac{1}{2(b-2)^2} - \\frac{1}{2(0-2)^2} \\)", correct: false },
              { text: "\\( \\left[-\\frac{1}{2(x-2)^2}\\right]_0^b = \\frac{1}{2}e^{-b^2} - \\frac{1}{2}e^{-0^2} \\)", correct: false }
            ],
            explanation: "Correcto: Evaluación en extremos.",
            hint: "Usa la primitiva correcta y evalúa \\(F(b) - F(0)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(\\frac{1}{2(b-2)^2}\\) cuando \\(b \\to 2^-\\)?",
            options: [
              { text: "Tiende a 0", correct: false },
              { text: "Tiende a \\(+\\infty\\)", correct: true },
              { text: "Tiende a \\(\\frac{1}{8}\\)", correct: false }
            ],
            explanation: "Correcto: \\((b-2)^2 \\to 0^+\\) hace que la fracción crezca sin cota.",
            hint: "¿Qué pasa cuando divides por un número muy pequeño?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Converge porque el intervalo es finito.", correct: false },
              { text: "No se puede determinar.", correct: false },
              { text: "Diverge porque el límite tiende a \\(-\\infty\\).", correct: true }
            ],
            explanation: "Correcto: uno de los términos diverge.",
            hint: "El resultado final del límite determina la convergencia."
          }
        ]
      },
      {
        name: "\\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx \\)",
        description: "Integral impropia de segunda especie - discontinuidad en extremo superior",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx \\)?",
            options: [
              { text: "Integral impropia de segunda especie por discontinuidad en \\(x=3\\).", correct: true },
              { text: "Integral de primera especie porque el límite superior es finito.", correct: false },
              { text: "Integral propia porque los extremos están definidos.", correct: false }
            ],
            explanation: "Correcto: la función diverge en el extremo superior.",
            hint: "Revisa si la función tiene discontinuidades en los extremos."
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define formalmente la integral impropia \\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx \\)?",
            options: [
              { text: "\\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx = \\lim\\limits_{b \\to 3^-} \\int_1^b \\frac{1}{\\sqrt{3-x}} dx \\)", correct: true },
              { text: "\\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx = \\lim\\limits_{a \\to 1^+} \\int_a^3 \\frac{1}{\\sqrt{3-x}} dx \\)", correct: false },
              { text: "\\( \\int_1^3 \\frac{1}{\\sqrt{3-x}} dx = \\lim\\limits_{b \\to \\infty} \\int_1^b \\frac{1}{\\sqrt{3-x}} dx \\)", correct: false }
            ],
            explanation: "Correcto: el problema está en el extremo superior, \\(x=3\\).",
            hint: "El límite es donde está la discontinuidad."
          },
          {
            title: "Paso 3: Primitiva de la función",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{\\sqrt{3-x}}\\)?",
            options: [
              { text: "\\( -2\\sqrt{3-x} + C \\)", correct: true },
              { text: "\\( 2\\sqrt{3-x} + C \\)", correct: false },
              { text: "\\( -2\\sqrt{x-3} + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u=3-x\\), \\(du = -dx\\).",
            hint: "Usa \\(u = 3-x\\), \\(du = -dx\\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_1^b \\frac{1}{\\sqrt{3-x}} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[ -2\\sqrt{3-x} \\right]_1^b = -2\\sqrt{3-b} + 2\\sqrt{3-1} \\)", correct: true },
              { text: "\\( \\left[ -2\\sqrt{3-x} \\right]_1^b = -2\\sqrt{3-b} - 2\\sqrt{3-1} \\)", correct: false },
              { text: "\\( \\left[ -2\\sqrt{3-x} \\right]_1^b = 2\\sqrt{3-b} + 2\\sqrt{3-1} \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa la primitiva en los extremos.",
            hint: "Siempre es \\(F(b)-F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(-2\\sqrt{3-b}\\) cuando \\(b \\to 3^-\\)?",
            options: [
              { text: "Tiende a \\(0\\).", correct: true },
              { text: "Tiende a \\(-\\infty\\).", correct: false },
              { text: "Tiende a \\(2\\sqrt{3}\\).", correct: false }
            ],
            explanation: "Correcto: \\(\\sqrt{3-b}\\) tiende a \\(0\\) por derecha.",
            hint: "¿Cuánto vale \\(\\sqrt{3-b}\\) cuando \\(b\\) está muy cerca de \\(3\\)?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral? ¿A qué valor?",
            options: [
              { text: "Converge y vale \\(2\\sqrt{2}\\).", correct: true },
              { text: "Diverge porque hay una raíz en el denominador.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: el límite existe y es finito.",
            hint: "Calcula el valor final usando el límite."
          }
        ]
      },
      {
        name: "\\( \\int_{-1}^1 \\frac{1}{x^{2/3}} dx \\)",
        description: "Integral impropia de segunda especie - discontinuidad en punto interior",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_{-1}^1 \\frac{1}{x^{2/3}} dx \\)?",
            options: [
              { text: "Impropia de segunda especie.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=0\\), dentro del intervalo.",
            hint: "¿La función está definida y es continua en \\(x=0\\)?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en dos partes?",
            options: [
              { text: "Porque \\(x=0\\) es punto de discontinuidad.", correct: true },
              { text: "Porque el intervalo es simétrico.", correct: false },
              { text: "Porque es más fácil calcularla.", correct: false }
            ],
            explanation: "Correcto: en \\(x=0\\) la función diverge.",
            hint: "Revisa el denominador en \\(x=0\\)."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(x^{-2/3}\\)?",
            options: [
              { text: "\\( 3\\sqrt[3]{x} + C \\)", correct: true },
              { text: "\\( \\ln|x| + C \\)", correct: false },
              { text: "\\( -3\\sqrt[3]{x} + C \\)", correct: false }
            ],
            explanation: "Correcto: aplicando la regla de potencias.",
            hint: "Usa \\( \\int x^n dx = \\frac{x^{n+1}}{n+1} + C \\) con \\(n=-2/3\\)."
          },
          {
            title: "Paso 4: Evaluación definida (primer intervalo)",
            question: "¿Cómo se evalúa \\( \\int_{-1}^0 x^{-2/3} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_{-1}^b \\) con \\(b \\to 0^-\\)", correct: true },
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_{-1}^0 \\)", correct: false },
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_{0}^b \\)", correct: false }
            ],
            explanation: "Correcto: el límite se toma hacia \\(0\\) por la izquierda.",
            hint: "El extremo superior es impropio."
          },
          {
            title: "Paso 5: Evaluación definida (segundo intervalo)",
            question: "¿Cómo se evalúa \\( \\int_{0}^1 x^{-2/3} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_a^1 \\) con \\(a \\to 0^+\\)", correct: true },
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_0^1 \\)", correct: false },
              { text: "\\( \\left[3\\sqrt[3]{x}\\right]_1^a \\) con \\(a \\to 0^-\\)", correct: false }
            ],
            explanation: "Correcto: el límite se toma hacia \\(0\\) por la derecha.",
            hint: "El extremo inferior es impropio."
          },
          {
            title: "Paso 6: Suma y conclusión",
            question: "¿A qué valor converge la integral total?",
            options: [
              { text: "\\(6\\)", correct: true },
              { text: "\\(0\\)", correct: false },
              { text: "Diverge.", correct: false }
            ],
            explanation: "Correcto: suma de ambas partes, \\(3+3\\).",
            hint: "Suma los límites de ambas partes."
          }
        ]
      },
      {
        name: "\\( \\int_0^{\\pi/2} \\tan(x) dx \\)",
        description: "Integral impropia de segunda especie - función trigonométrica divergente",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\pi/2} \\tan(x) dx \\)?",
            options: [
              { text: "Impropia de segunda especie.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: la función es discontinua en el extremo superior \\(x=\\pi/2\\).",
            hint: "¿En algún extremo hay discontinuidad vertical?"
          },
          {
            title: "Paso 2: Definición de integral impropia",
            question: "¿Cómo se define formalmente la integral impropia \\( \\int_0^{\\pi/2} \\tan(x) dx \\)?",
            options: [
              { text: "\\( \\int_0^{\\pi/2} \\tan(x) dx = \\lim\\limits_{b \\to (\\pi/2)^-} \\int_0^b \\tan(x) dx \\)", correct: true },
              { text: "\\( \\int_0^{\\pi/2} \\tan(x) dx = \\lim\\limits_{a \\to 0^+} \\int_a^{\\pi/2} \\tan(x) dx \\)", correct: false },
              { text: "\\( \\int_0^{\\pi/2} \\tan(x) dx = \\lim\\limits_{b \\to \\infty} \\int_0^b \\tan(x) dx \\)", correct: false }
            ],
            explanation: "Correcto: el límite es en el extremo superior.",
            hint: "El límite está donde la función diverge."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\tan(x)\\)?",
            options: [
              { text: "\\( -\\ln|\\cos x| + C \\)", correct: true },
              { text: "\\( \\ln|\\sin x| + C \\)", correct: false },
              { text: "\\( -\\ln|\\sin x| + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u = \\cos x\\).",
            hint: "Deriva la respuesta y verifica si da \\(\\tan(x)\\)."
          },
          {
            title: "Paso 4: Evaluación definida",
            question: "¿Cómo se evalúa la integral definida \\( \\int_0^b \\tan(x) dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[ -\\ln|\\cos x| \\right]_0^b = -\\ln|\\cos b| + \\ln|\\cos 0| \\)", correct: true },
              { text: "\\( \\left[ -\\ln|\\cos x| \\right]_0^b = -\\ln|\\cos b| - \\ln|\\cos 0| \\)", correct: false },
              { text: "\\( \\left[ -\\ln|\\cos x| \\right]_0^b = -\\ln|\\cos 0| + \\ln|\\cos b| \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa en ambos extremos.",
            hint: "Es \\(F(b) - F(0)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(-\\ln|\\cos b|\\) cuando \\(b \\to (\\pi/2)^-\\)?",
            options: [
              { text: "Tiende a \\(+\\infty\\).", correct: true },
              { text: "Tiende a \\(0\\).", correct: false },
              { text: "Tiende a \\(1\\).", correct: false }
            ],
            explanation: "Correcto: \\(\\cos b \\to 0^+\\), el logaritmo diverge.",
            hint: "¿Qué pasa con \\(\\ln(x)\\) cuando \\(x\\) se acerca a \\(0\\) por valores positivos?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Diverge, porque el límite tiende a \\(+\\infty\\).", correct: true },
              { text: "Converge a \\(1\\).", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: el valor no es finito.",
            hint: "El valor del límite define la convergencia."
          }
        ]
      },
      {
        name: "\\( \\int_0^4 \\frac{1}{x \\ln x} dx \\)",
        description: "Integral impropia de segunda especie - múltiples discontinuidades",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^4 \\frac{1}{x \\ln x} dx \\)?",
            options: [
              { text: "Impropia de segunda especie con múltiples discontinuidades.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidades en \\(x=0\\) y \\(x=1\\).",
            hint: "¿En qué puntos la función no está definida o diverge?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en dos partes?",
            options: [
              { text: "Porque \\(x=1\\) es punto de discontinuidad dentro del intervalo.", correct: true },
              { text: "Porque el intervalo es largo.", correct: false },
              { text: "Porque la integral es simétrica.", correct: false }
            ],
            explanation: "Correcto: en \\(x=1\\) el denominador se anula.",
            hint: "Revisa el denominador en \\(x=1\\)."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{x \\ln x}\\)?",
            options: [
              { text: "\\( \\ln|\\ln x| + C \\)", correct: true },
              { text: "\\( \\ln|x| + C \\)", correct: false },
              { text: "\\( -\\frac{1}{\\ln x} + C \\)", correct: false }
            ],
            explanation: "Correcto: por sustitución \\(u = \\ln x\\).",
            hint: "Usa \\(u = \\ln x\\), \\(du = \\frac{1}{x} dx\\)."
          },
          {
            title: "Paso 4: Impropiedad en \\(x=1\\)",
            question: "¿Qué sucede al calcular \\( \\int_{1/2}^b \\frac{1}{x \\ln x} dx \\) cuando \\(b \\to 1^-\\)?",
            options: [
              { text: "\\(-\\infty\\)", correct: true },
              { text: "\\(0\\)", correct: false },
              { text: "\\(+\\infty\\)", correct: false }
            ],
            explanation: "Correcto: \\(\\ln| \\ln b| \\to -\\infty\\) porque \\(\\ln b \\to 0^+\\).",
            hint: "¿Qué pasa con \\(\\ln x\\) cuando \\(x\\) se acerca a \\(1\\)?"
          },
          {
            title: "Paso 5: Convergencia de las partes",
            question: "¿Qué se concluye si una de las partes diverge?",
            options: [
              { text: "La integral original diverge.", correct: true },
              { text: "Hay que seguir sumando.", correct: false },
              { text: "La integral puede ser convergente igual.", correct: false }
            ],
            explanation: "Correcto: basta que una parte diverja.",
            hint: "¿Qué dice el criterio para suma de integrales impropias?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Diverge, porque una parte es infinita.", correct: true },
              { text: "Converge, porque la primitiva existe.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: ya basta con que una parte no exista o sea infinita.",
            hint: "Basta una parte divergente para que toda la integral diverja."
          }
        ]
      }
    ],
    tercera: [
      {
        name: "\\( \\int_0^{\\infty} \\frac{1}{\\sqrt{x(x+1)}} dx \\)",
        description: "Integral impropia de tercera especie - discontinuidad en x=0 y límite infinito",
        steps: [
          {
            title: "Paso 1: Clasificación de la integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\infty} \\frac{1}{\\sqrt{x(x+1)}} dx \\)?",
            options: [
              { text: "De primera especie.", correct: false },
              { text: "De tercera especie.", correct: true },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=0\\) y el límite superior es infinito.",
            hint: "¿El intervalo es infinito? ¿Hay discontinuidades?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Cómo se resuelve esta integral impropia?",
            options: [
              { text: "Dividiendo en \\( \\int_0^1 \\) y \\( \\int_1^{\\infty} \\).", correct: true },
              { text: "Directamente con sustitución trigonométrica.", correct: false },
              { text: "No se puede resolver.", correct: false }
            ],
            explanation: "Correcto: así se separan los dos tipos de impropiedad.",
            hint: "¿Dónde están los problemas de continuidad y de infinito?"
          },
          {
            title: "Paso 3: Tipo de cada parte",
            question: "¿Qué tipo de impropiedad tiene cada parte?",
            options: [
              { text: "Primera parte es de segunda especie, la segunda de primera especie.", correct: true },
              { text: "Ambas son de segunda especie.", correct: false },
              { text: "Ambas son de primera especie.", correct: false }
            ],
            explanation: "Correcto: la primera por discontinuidad en \\(x=0\\), la segunda por límite infinito.",
            hint: "Mira la integral en \\(x=0\\) y en infinito."
          },
          {
            title: "Paso 4: Evaluación de la primera parte",
            question: "¿Qué método es más conveniente para \\( \\int_0^1 \\frac{1}{\\sqrt{x(x+1)}} dx \\)?",
            options: [
              { text: "Sustitución \\(x = u^2\\) y luego \\(u = \\tan \\theta\\).", correct: true },
              { text: "Sustitución directa \\(u = x+1\\).", correct: false },
              { text: "No se puede resolver con sustitución.", correct: false }
            ],
            explanation: "Correcto: lleva a una integral con arctan.",
            hint: "Prueba con \\(x = u^2\\)."
          },
          {
            title: "Paso 5: Cálculo del límite de la segunda parte",
            question: "¿Qué sucede con \\( \\arctan(\\sqrt{b}) \\) cuando \\( b \\to \\infty \\)?",
            options: [
              { text: "Tiende a \\(0\\).", correct: false },
              { text: "Tiende a \\( \\frac{\\pi}{2} \\).", correct: true },
              { text: "Tiende a \\( \\pi \\).", correct: false }
            ],
            explanation: "Correcto: arctan de infinito es \\( \\frac{\\pi}{2} \\).",
            hint: "¿Cuál es el límite de \\( \\arctan(x) \\) cuando \\(x\\) tiende a infinito?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿La integral total converge o diverge? ¿A qué valor?",
            options: [
              { text: "Diverge, porque hay infinito en el dominio.", correct: false },
              { text: "Converge a \\( \\pi \\).", correct: true },
              { text: "Converge a \\( \\frac{\\pi}{2} \\).", correct: false }
            ],
            explanation: "Correcto: suma los límites de ambas partes y da \\( \\pi \\).",
            hint: "Suma los límites de ambas partes."
          }
        ]
      },
      {
        name: "\\( \\int_0^{\\infty} \\frac{e^{-x}}{\\sqrt{x}} dx \\)",
        description: "Integral impropia de tercera especie - análisis por criterio de comparación",
        steps: [
          {
            title: "Paso 1: Clasificación de la integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\infty} \\frac{e^{-x}}{\\sqrt{x}} dx \\)?",
            options: [
              { text: "Segunda especie.", correct: false },
              { text: "Primera especie.", correct: false },
              { text: "Tercera especie.", correct: true }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=0\\) y el límite superior es infinito.",
            hint: "¿Hay discontinuidad y/o infinito?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Cómo se analiza la integral?",
            options: [
              { text: "Dividiendo en \\( \\int_0^1 \\) y \\( \\int_1^{\\infty} \\).", correct: true },
              { text: "Directamente con integración por partes.", correct: false },
              { text: "No se puede dividir.", correct: false }
            ],
            explanation: "Correcto: permite aplicar el criterio de comparación.",
            hint: "Analiza por intervalos donde está el problema."
          },
          {
            title: "Paso 3: Primer intervalo y criterio",
            question: "¿Qué criterio se usa en \\( \\int_0^1 \\frac{e^{-x}}{\\sqrt{x}} dx \\)?",
            options: [
              { text: "Comparación directa con \\(e^{-x}\\).", correct: false },
              { text: "Comparación por límite con \\( \\frac{1}{\\sqrt{x}} \\).", correct: true },
              { text: "Integración directa.", correct: false }
            ],
            explanation: "Correcto: ambos tienen la misma impropiedad en \\(x=0\\).",
            hint: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx \\) converge."
          },
          {
            title: "Paso 4: Límite del cociente",
            question: "¿Cuál es el valor del límite \\( \\lim\\limits_{x \\to 0^+} \\frac{e^{-x}/x}{1/x} \\)?",
            options: [
              { text: "\\(1\\)", correct: true },
              { text: "\\(0\\)", correct: false },
              { text: "\\(\\infty\\)", correct: false }
            ],
            explanation: "Correcto: el límite da \\(e^{-0} = 1\\).",
            hint: "Divide las dos funciones y simplifica."
          },
          {
            title: "Paso 5: Segundo intervalo y criterio",
            question: "¿Qué criterio se usa en \\( \\int_1^{\\infty} \\frac{e^{-x}}{\\sqrt{x}} dx \\)?",
            options: [
              { text: "Comparación directa con \\(e^{-x}\\).", correct: true },
              { text: "Comparación por límite con \\(1/x\\).", correct: false },
              { text: "Sustitución trigonométrica.", correct: false }
            ],
            explanation: "Correcto: para \\(x \\geq 1\\), \\( \\frac{e^{-x}}{\\sqrt{x}} \\leq e^{-x} \\).",
            hint: "\\(e^{-x}\\) es integrable en \\([1,\\infty)\\)."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿La integral total converge o diverge?",
            options: [
              { text: "Converge.", correct: true },
              { text: "Diverge.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: ambas partes convergen por comparación.",
         

         
          }
        ]
      },
      {
        name: "\\( \\int_1^{\\infty} \\frac{1}{x^2-1} dx \\)",
        description: "Integral impropia de tercera especie - discontinuidad en x=1 y límite infinito",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_1^{\\infty} \\frac{1}{x^2-1} dx \\)?",
            options: [
              { text: "Impropia de tercera especie.", correct: true },
              { text: "Impropia de segunda especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=1\\) y un infinito en el superior.",
            hint: "¿Hay discontinuidad interna y límite infinito?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en dos partes en \\(x=2\\)?",
            options: [
              { text: "Porque \\(x=1\\) es discontinuidad y \\(x=2\\) es un punto intermedio útil.", correct: true },
              { text: "Porque \\(x=2\\) es el único punto de discontinuidad.", correct: false },
              { text: "Porque facilita la integración.", correct: false }
            ],
            explanation: "Correcto: \\(x=2\\) separa la impropiedad de \\(x=1\\) y el infinito.",
            hint: "\\(x=1\\) es el punto de impropiedad y \\(x=2\\) es un corte auxiliar."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{x^2-1}\\)?",
            options: [
              { text: "\\( \\frac{1}{2} \\ln \\left| \\frac{x-1}{x+1} \\right| + C \\)", correct: true },
              { text: "\\( \\ln|x^2-1| + C \\)", correct: false },
              { text: "\\( \\arctan(x) + C \\)", correct: false }
            ],
            explanation: "Correcto: se obtiene por fracciones parciales.",
            hint: "Separa en fracciones parciales antes de integrar."
          },
          {
            title: "Paso 4: Evaluación definida (primer intervalo)",
            question: "¿Cómo se evalúa la integral definida \\( \\int_a^2 \\frac{1}{x^2-1} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[ \\frac{1}{2} \\ln\\left| \\frac{x-1}{x+1} \\right| \\right]_a^2 = \\frac{1}{2} \\ln\\left(\\frac{2-1}{2+1}\\right) - \\frac{1}{2} \\ln\\left( \\frac{a-1}{a+1} \\right) \\)", correct: true },
              { text: "\\( \\left[ \\ln(x-1) - \\ln(x+1) \\right]_a^2 \\)", correct: false },
              { text: "\\( \\left[ \\frac{1}{2} \\ln(x^2-1) \\right]_a^2 \\)", correct: false }
            ],
            explanation: "Correcto: evaluada correctamente.",
            hint: "Usa la primitiva correcta y aplica \\(F(2)-F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite cuando \\(a \\to 1^+\\)",
            question: "¿Qué sucede con \\(\\ln(a-1)\\) cuando \\(a \\to 1^+\\)?",
            options: [
              { text: "Tiende a \\(-\\infty\\).", correct: true },
              { text: "Tiende a \\(0\\).", correct: false },
              { text: "Tiende a \\(+\\infty\\).", correct: false }
            ],
            explanation: "Correcto: \\(\\ln\\) de un número positivo pequeño tiende a \\(-\\infty\\).",
            hint: "¿Qué pasa con \\(\\ln(x)\\) si \\(x \\to 0^+\\)?"
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Diverge, porque el límite tiende a infinito.", correct: true },
              { text: "Converge, porque la primitiva existe.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: la primera parte diverge.",
            hint: "Basta una parte divergente para que toda la integral diverja."
          }
        ]
      },
      {
        name: "\\( \\int_{-\\infty}^1 \\frac{1}{x^2-4} dx \\)",
        description: "Integral impropia de tercera especie - límite infinito inferior y discontinuidad en x=-2",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_{-\\infty}^1 \\frac{1}{x^2-4} dx \\)?",
            options: [
              { text: "Impropia de tercera especie.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay infinito en el extremo inferior y discontinuidad en \\(x=-2\\).",
            hint: "¿Hay infinito en algún extremo y discontinuidad en el dominio?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en dos partes?",
            options: [
              { text: "Porque \\(x=-2\\) es un punto de discontinuidad y el infinito está en \\(-\\infty\\).", correct: true },
              { text: "Porque la integral es muy larga.", correct: false },
              { text: "Porque el denominador es cuadrático.", correct: false }
            ],
            explanation: "Correcto: cada impropiedad debe tratarse por separado.",
            hint: "Separa cada impropiedad (infinito o discontinuidad) en su propio intervalo."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{x^2-4}\\)?",
            options: [
              { text: "\\( \\frac{1}{4}\\ln\\left| \\frac{x-2}{x+2} \\right| + C \\)", correct: true },
              { text: "\\( \\ln|x^2-4| + C \\)", correct: false },
              { text: "\\( \\arctan(x) + C \\)", correct: false }
            ],
            explanation: "Correcto: se obtiene por fracciones parciales.",
            hint: "Usa fracciones parciales antes de integrar."
          },
          {
            title: "Paso 4: Evaluación definida (primer intervalo)",
            question: "¿Cómo se evalúa la integral definida \\( \\int_a^{-2} \\frac{1}{x^2-4} dx \\) usando la primitiva?",
            options: [
              { text: "\\( \\left[ \\frac{1}{4} \\ln\\left| \\frac{x-2}{x+2} \\right| \\right]_a^{-2} \\)", correct: true },
              { text: "\\( \\left[ \\ln(x-2) - \\ln(x+2) \\right]_a^{-2} \\)", correct: false },
              { text: "\\( \\left[ \\frac{1}{4}\\ln(x^2-4) \\right]_a^{-2} \\)", correct: false }
            ],
            explanation: "Correcto: debe evaluarse en los extremos.",
            hint: "Es \\(F(-2)-F(a)\\), usando la primitiva correcta."
          },
          {
            title: "Paso 5: Análisis del límite cuando \\(a \\to -2\\)",
            question: "¿Qué ocurre con \\(\\ln|a-2|\\) y \\(\\ln|a+2|\\) cuando \\(a \\to -2^-\\) y \\(a \\to -2^+\\)?",
            options: [
              { text: "\\(\\ln|a+2| \\to -\\infty\\) y la integral diverge.", correct: true },
              { text: "Ambos tienden a cero.", correct: false },
              { text: "Tienden a un valor finito.", correct: false }
            ],
            explanation: "Correcto: cuando \\(a\\) se acerca a \\(-2\\) por derecha o izquierda, uno de los logaritmos diverge.",
            hint: "El logaritmo de un número positivo pequeño es muy grande negativo."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿Converge o diverge la integral?",
            options: [
              { text: "Diverge, porque una parte diverge.", correct: true },
              { text: "Converge, porque la primitiva existe.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: basta con una parte divergente para que toda la integral diverja.",
            hint: "Basta una parte divergente para que toda la integral diverja."
          }
        ]
      },
      {
        name: "\\( \\int_0^{\\infty} \\frac{1}{x e^x} dx \\)",
        description: "Integral impropia de tercera especie - discontinuidad en x=0 y límite infinito",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\infty} \\frac{1}{x e^x} dx \\)?",
            options: [
              { text: "Impropia de tercera especie.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=0\\) y el límite superior es infinito.",
            hint: "¿Hay discontinuidad en el dominio y/o infinito en los extremos?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en dos partes, por ejemplo, en \\(x=1\\)?",
            options: [
              { text: "Porque hay una discontinuidad en \\(x=0\\) y un infinito en \\(+\\infty\\).", correct: true },
              { text: "Porque es más fácil de calcular.", correct: false },
              { text: "Porque \\(e^x\\) es especial en \\(x=1\\).", correct: false }
            ],
            explanation: "Correcto: cada impropiedad se trata por separado.",
            hint: "Siempre hay que separar las impropiedades para justificar cada parte."
          },
          {
            title: "Paso 3: Criterio de comparación por límite",
            question: "¿Qué función conviene comparar con \\(\\frac{e^{-x}}{x}\\) cerca de \\(x=0\\)?",
            options: [
              { text: "\\( g(x) = \\frac{1}{x} \\)", correct: true },
              { text: "\\( g(x) = e^{-x} \\)", correct: false },
              { text: "\\( g(x) = x \\)", correct: false }
            ],
            explanation: "Correcto: cerca de \\(x=0\\), \\(e^{-x} \\to 1\\), así que el comportamiento es como \\(\\frac{1}{x}\\).",
            hint: "Piensa en el comportamiento dominante en \\(x \\to 0^+\\)."
          },
          {
            title: "Paso 4: Límite del cociente",
            question: "¿Cuál es el valor del límite \\( \\lim\\limits_{x \\to 0^+} \\frac{e^{-x}/x}{1/x} \\)?",
            options: [
              { text: "\\(1\\)", correct: true },
              { text: "\\(0\\)", correct: false },
              { text: "\\(\\infty\\)", correct: false }
            ],
            explanation: "Correcto: el límite da \\(e^{-0} = 1\\).",
            hint: "Divide las dos funciones y simplifica."
          },
          {
            title: "Paso 5: Análisis de la convergencia",
            question: "¿Por qué la integral \\( \\int_0^1 \\frac{e^{-x}}{x}\\,dx \\) diverge?",
            options: [
              { text: "Porque se comporta como \\( \\int_0^1 \\frac{1}{x}\\,dx \\), que diverge.", correct: true },
              { text: "Porque \\(e^{-x}\\) diverge.", correct: false },
              { text: "Porque \\(e^{-x}/x\\) tiende a cero.", correct: false }
            ],
            explanation: "Correcto: ambos tienen la misma impropiedad en \\(x=0\\).",
            hint: "Mira el comportamiento dominante cerca del cero."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿La integral original converge o diverge?",
            options: [
              { text: "Diverge, porque una parte diverge.", correct: true },
              { text: "Converge, porque el límite del cociente es finito.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: basta una parte divergente para la divergencia global.",
            hint: "Con una sola parte divergente ya está definida la integral."
          }
        ]
      },
      {
        name: "\\( \\int_0^{\\infty} \\frac{1}{(x-1)^2} dx \\)",
        description: "Integral impropia de tercera especie - discontinuidad en x=1 y límite infinito",
        steps: [
          {
            title: "Paso 1: Tipo de integral",
            question: "¿Qué tipo de integral es \\( \\int_0^{\\infty} \\frac{1}{(x-1)^2} dx \\)?",
            options: [
              { text: "Impropia de tercera especie.", correct: true },
              { text: "Impropia de primera especie.", correct: false },
              { text: "Propia.", correct: false }
            ],
            explanation: "Correcto: hay discontinuidad en \\(x=1\\) y el límite superior es infinito.",
            hint: "¿Hay infinito o discontinuidad interna en el intervalo?"
          },
          {
            title: "Paso 2: División en partes",
            question: "¿Por qué se divide la integral en partes en \\(x=1\\) y \\(x=2\\)?",
            options: [
              { text: "Para aislar la discontinuidad (\\(x=1\\)) y el infinito (\\(x \\to \\infty\\)).", correct: true },
              { text: "Porque \\(x=2\\) es el único punto de discontinuidad.", correct: false },
              { text: "Porque facilita la integración.", correct: false }
            ],
            explanation: "Correcto: \\(x=2\\) separa la impropiedad de \\(x=1\\) y el infinito.",
            hint: "\\(x=1\\) es el punto de impropiedad y \\(x=2\\) es un corte auxiliar."
          },
          {
            title: "Paso 3: Primitiva",
            question: "¿Cuál es la primitiva de \\(\\frac{1}{(x-1)^2}\\)?",
            options: [
              { text: "\\( -\\frac{1}{x-1} + C \\)", correct: true },
              { text: "\\( \\ln|x-1| + C \\)", correct: false },
              { text: "\\( \\frac{1}{x-1} + C \\)", correct: false }
            ],
            explanation: "Correcto: se obtiene fácilmente con sustitución.",
            hint: "Deriva la respuesta para chequear el signo."
          },
          {
            title: "Paso 4: Evaluación definida (primer intervalo)",
            question: "¿Cómo se evalúa \\( \\int_0^b \\frac{1}{(x-1)^2} dx \\) cuando \\(b \\to 1^-\\)?",
            options: [
              { text: "\\( \\left[ -\\frac{1}{x-1} \\right]_0^b = -\\frac{1}{b-1} + 1 \\)", correct: true },
              { text: "\\( \\left[ -\\frac{1}{x-1} \\right]_0^b = \\frac{1}{b-1} + 1 \\)", correct: false },
              { text: "\\( \\left[ -\\frac{1}{x-1} \\right]_b^0 = -\\frac{1}{0-1} + \\frac{1}{b-1} \\)", correct: false }
            ],
            explanation: "Correcto: se evalúa en ambos extremos y se toma el límite.",
            hint: "Siempre es \\(F(b)-F(a)\\)."
          },
          {
            title: "Paso 5: Análisis del límite",
            question: "¿Qué sucede con \\(-\\frac{1}{b-1}\\) cuando \\(b \\to 1^-\\)?",
            options: [
              { text: "Tiende a \\(-\\infty\\).", correct: true },
              { text: "Tiende a \\(0\\).", correct: false },
              { text: "Tiende a \\(1\\).", correct: false }
            ],
            explanation: "Correcto: el denominador se acerca a \\(0^-\\), así que la fracción diverge negativamente.",
            hint: "Piensa en dividir \\(-1\\) por un número pequeño negativo."
          },
          {
            title: "Paso 6: Conclusión",
            question: "¿La integral original converge o diverge?",
            options: [
              { text: "Diverge, porque la primera parte diverge.", correct: true },
              { text: "Converge, porque el límite existe.", correct: false },
              { text: "No se puede determinar.", correct: false }
            ],
            explanation: "Correcto: basta una parte divergente para que la integral sea divergente.",
            hint: "Solo se necesita una parte divergente."
          }
        ]
      }
    ]
  };

  // Función para actualizar la información de progreso
  function updateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    const stepInfo = document.getElementById('step-info');
    
    if (progressFill && steps.length > 0) {
      const progress = ((index + 1) / steps.length) * 100;
      progressFill.style.width = `${progress}%`;
    }
    
    if (stepInfo) {
      if (selectedType && selectedExerciseIndex !== null) {
        stepInfo.textContent = `Paso ${index + 1} de ${steps.length}`;
      } else {
        stepInfo.textContent = 'Selecciona un tipo de integral';
      }
    }
  }

  // Función para actualizar información de puntuación
  function updateScoreInfo() {
    const scoreInfo = document.getElementById('score-info');
    if (scoreInfo) {
      if (steps.length > 0) {
        scoreInfo.textContent = `Puntuación: ${correctCount}/${steps.length}`;
      } else {
        scoreInfo.textContent = 'Puntuación: 0/0';
      }
    }
  }

  // Función showHint implementada
  window.showHint = function() {
    if (!steps || !steps[index]) return;
    
    const currentStep = steps[index];
    let hintContainer = document.getElementById('hint-container');
    
    if (!hintContainer && currentStep.hint) {
      hintContainer = document.createElement('div');
      hintContainer.id = 'hint-container';
      hintContainer.className = 'mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded fade-in';
      hintContainer.innerHTML = `
        <div class="flex items-start">
          <span class="text-yellow-600 mr-2">💡</span>
          <div>
            <h4 class="font-semibold text-yellow-800">Pista:</h4>
            <p class="text-yellow-700">${currentStep.hint}</p>
          </div>
        </div>
      `;
      
      document.getElementById('step-container').appendChild(hintContainer);
      
      if (window.MathJax) {
        MathJax.typesetPromise([hintContainer]);
      }
      
      hintsUsed++;
      updateScoreInfo();
    }
    
    // Ocultar botón de hint
    const hintBtn = document.getElementById('hint-btn');
    if (hintBtn) {
      hintBtn.classList.add('hidden');
    }
  };

  function renderStep() {
    answered = userAnswers[index] !== null;
    const step = steps[index];
    const container = document.getElementById('step-container');
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = '';
    
    // Actualizar progreso y puntuación
    updateProgressBar();
    updateScoreInfo();
    
    let html = `
      <div class="fade-in">
        <h2 class="text-xl font-semibold mb-2 text-blue-600">${step.title}</h2>
        <p class="mb-4">${step.question}</p>
        <div class="flex flex-col gap-3">
          ${step.options.map((opt, i) => `
            <button 
              class="option-btn bg-white border border-blue-400 text-blue-700 px-4 py-2 rounded hover:bg-blue-100 transition text-left
                ${userAnswers[index] !== null && opt.correct ? 'correct-answer' : ''}
                ${userAnswers[index] !== null && !opt.correct && userAnswers[index] === i ? 'incorrect-answer' : ''}"
              data-index="${i}"
              ${userAnswers[index] !== null ? 'disabled' : ''}
            >
              ${opt.text}
            </button>
          `).join('')}
        </div>
      </div>
    `;
    container.innerHTML = html;

    // Mostrar feedback si ya fue respondido
    if (userAnswers[index] !== null) {
      const isCorrect = step.options[userAnswers[index]].correct;
      feedback.innerHTML = `
        <div class="mt-3 p-3 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} fade-in">
          ${isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto.'} ${step.explanation}
        </div>
      `;
      document.getElementById('next-btn').disabled = false;
      
      // Ocultar botón de hint si ya respondió
      const hintBtn = document.getElementById('hint-btn');
      if (hintBtn) {
        hintBtn.classList.add('hidden');
      }
    } else {
      // Configurar event listeners para las opciones
      document.querySelectorAll('.option-btn').forEach(btn => {
        btn.onclick = (e) => {
          if (answered) return;
          answered = true;
          const idx = parseInt(btn.getAttribute('data-index'));
          const correct = step.options[idx].correct;
          userAnswers[index] = idx;
          if (correct) correctCount++;
          
          // Aplicar estilos visuales
          btn.classList.add(correct ? 'correct-answer' : 'incorrect-answer');
          
          // Mostrar todas las respuestas correctas
          document.querySelectorAll('.option-btn').forEach((b, i) => {
            if (step.options[i].correct) {
              b.classList.add('correct-answer');
            }
            b.disabled = true;
          });
          
          feedback.innerHTML = `
            <div class="mt-3 p-3 rounded ${correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} fade-in">
              ${correct ? '✅ ¡Correcto!' : '❌ Incorrecto.'} ${step.explanation}
            </div>
          `;
          
          document.getElementById('next-btn').disabled = false;
          updateScoreInfo();
          
          // Ocultar botón de hint
          const hintBtn = document.getElementById('hint-btn');
          if (hintBtn) {
            hintBtn.classList.add('hidden');
          }
          
          if (window.MathJax) MathJax.typesetPromise();
        };
      });
      
      // Mostrar botón de hint si no ha respondido
      const hintBtn = document.getElementById('hint-btn');
      if (hintBtn && step.hint && !answered) {
        hintBtn.classList.remove('hidden');
      }
      
      document.getElementById('next-btn').disabled = true;
    }

    // Configurar botones de navegación
    document.getElementById('next-btn').style.display = '';
    document.getElementById('prev-btn').style.display = '';
    document.getElementById('prev-btn').disabled = (index === 0);
    
    // Remover hint anterior si existe
    const oldHint = document.getElementById('hint-container');
    if (oldHint) {
      oldHint.remove();
    }
    
    if (window.MathJax) MathJax.typesetPromise();
  }

  function nextStep() {
    // Verificar que hay pasos disponibles
    if (!steps || steps.length === 0) return;
    
    // Solo avanzar si ya se respondió la pregunta actual
    if (userAnswers[index] === null) {
      alert('Por favor responde la pregunta antes de continuar.');
      return;
    }
    
    if (index < steps.length - 1) {
      index++;
      renderStep();
    } else {
      showResults();
    }
  }

  function prevStep() {
    if (index > 0) {
      index--;
      renderStep();
    }
  }

  function showResults() {
    const container = document.getElementById('step-container');
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = '';
    
    const scoreData = {
      correct: correctCount,
      total: steps.length,
      percentage: Math.round((correctCount / steps.length) * 100),
      hintsUsed: hintsUsed,
      timeSpent: Math.round((Date.now() - startTime) / 1000)
    };
    
    // Actualizar barra de progreso al 100%
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
      progressFill.style.width = '100%';
    }
    
    container.innerHTML = `
      <div class="text-center fade-in">
        <h2 class="text-2xl font-bold mb-4 text-blue-600">¡Quiz Completado!</h2>
        
        <div class="bg-blue-50 p-6 rounded-lg mb-6">
          <div class="text-4xl font-bold text-blue-600 mb-2">${scoreData.percentage}%</div>
          <p class="text-gray-600">Puntuación Final</p>
        </div>
        
        <div class="grid grid-cols-2 gap-4 mb-6 text-sm">
          <div class="bg-green-50 p-4 rounded">
            <div class="text-2xl font-bold text-green-600">${scoreData.correct}</div>
            <div class="text-green-700">Correctas</div>
          </div>
          <div class="bg-red-50 p-4 rounded">
            <div class="text-2xl font-bold text-red-600">${scoreData.total - scoreData.correct}</div>
            <div class="text-red-700">Incorrectas</div>
          </div>
          <div class="bg-yellow-50 p-4 rounded">
            <div class="text-2xl font-bold text-yellow-600">${scoreData.hintsUsed}</div>
            <div class="text-yellow-700">Pistas Usadas</div>
          </div>
          <div class="bg-purple-50 p-4 rounded">
            <div class="text-2xl font-bold text-purple-600">${scoreData.timeSpent}s</div>
            <div class="text-purple-700">Tiempo Total</div>
          </div>
        </div>
        
        <p class="text-gray-600 mb-6">
          ${scoreData.percentage >= 80 ? '¡Excelente trabajo! 🎉' : 
            scoreData.percentage >= 60 ? '¡Buen esfuerzo! 👍' : 
            'Sigue practicando 💪'}
        </p>
      </div>
    `;

    // Actualizar información de progreso
    const stepInfo = document.getElementById('step-info');
    if (stepInfo) {
      stepInfo.textContent = 'Quiz completado';
    }

    // Mostrar botón de reinicio y ocultar navegación
    document.getElementById('restart-btn').classList.remove('hidden');
    document.getElementById('next-btn').disabled = true;
    document.getElementById('prev-btn').disabled = true;
    document.getElementById('hint-btn').classList.add('hidden');
    
    if (window.MathJax) MathJax.typesetPromise();
  }

  function restartQuiz() {
    selectedType = null;
    selectedExerciseIndex = null;
    index = 0;
    answered = false;
    correctCount = 0;
    userAnswers = [];
    steps = [];
    hintsUsed = 0;
    startTime = Date.now();
    timePerStep = [];
    
    renderTypeSelector();
    document.getElementById('restart-btn').classList.add('hidden');
    document.getElementById('hint-btn').classList.add('hidden');
    
    // Reset de la barra de progreso
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
      progressFill.style.width = '0%';
    }
    
    updateScoreInfo();
  }

  function renderTypeSelector() {
    const container = document.getElementById('step-container');
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = '';
    
    // Actualizar información
    const stepInfo = document.getElementById('step-info');
    if (stepInfo) {
      stepInfo.textContent = 'Selecciona un tipo de integral';
    }
    
    updateScoreInfo();
    
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('hint-btn').classList.add('hidden');
    
    container.innerHTML = `
      <div class="fade-in">
        <h1 class="text-3xl font-bold mb-6 text-blue-700 text-center">Resolución guiada: Integral Impropia</h1>
        <h2 class="text-xl font-semibold mb-4 text-blue-600 text-center">Selecciona el tipo de integral impropia</h2>
        <div class="flex flex-col gap-6">
          <button class="type-btn bg-white border border-blue-400 text-blue-700 px-4 py-4 rounded hover:bg-blue-100 transition text-lg" data-type="primera">
            <div class="font-bold">Primera Especie</div>
            <div class="text-sm text-gray-600">Límites de integración infinitos</div>
          </button>
          <button class="type-btn bg-white border border-blue-400 text-blue-700 px-4 py-4 rounded hover:bg-blue-100 transition text-lg" data-type="segunda">
            <div class="font-bold">Segunda Especie</div>
            <div class="text-sm text-gray-600">Discontinuidades en el integrando</div>
          </button>
          <button class="type-btn bg-white border border-blue-400 text-blue-700 px-4 py-4 rounded hover:bg-blue-100 transition text-lg" data-type="tercera">
            <div class="font-bold">Tercera Especie</div>
            <div class="text-sm text-gray-600">Combinación de ambas impropiedades</div>
          </button>
        </div>
      </div>
    `;
    
    document.querySelectorAll('.type-btn').forEach(btn => {
      btn.onclick = () => {
        selectedType = btn.getAttribute('data-type');
        renderExerciseSelector(selectedType);
      };
    });
  }

  function renderExerciseSelector(type) {
    const container = document.getElementById('step-container');
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = '';
    
    // Actualizar información
    const stepInfo = document.getElementById('step-info');
    if (stepInfo) {
      stepInfo.textContent = `Selecciona un ejercicio de ${type} especie`;
    }
    
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('hint-btn').classList.add('hidden');
    
    const exercises = exercisesByType[type];
    
    container.innerHTML = `
      <div class="fade-in">
        <h2 class="text-xl font-semibold mb-4 text-blue-600 text-center">Selecciona un ejercicio de ${type} especie</h2>
        <div class="flex flex-col gap-4">
          ${exercises.map((exercise, i) => `
            <button class="exercise-btn bg-white border border-green-400 text-green-700 px-6 py-4 rounded hover:bg-green-100 transition text-left" data-exercise="${i}">
              <div class="font-semibold text-lg mb-2">Ejercicio ${i + 1}</div>
              <div class="text-base math-content">${exercise.name}</div>
              <div class="text-sm text-gray-600 mt-1">${exercise.description}</div>
            </button>
          `).join('')}
        </div>
        <button class="back-to-types mt-6 bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
          ← Volver a tipos
        </button>
      </div>
    `;
    
    document.querySelectorAll('.exercise-btn').forEach(btn => {
      btn.onclick = () => {
        selectedExerciseIndex = parseInt(btn.getAttribute('data-exercise'));
        steps = exercises[selectedExerciseIndex].steps;
        index = 0;
        answered = false;
        correctCount = 0;
        userAnswers = Array(steps.length).fill(null);
        hintsUsed = 0;
        startTime = Date.now();
        timePerStep = [];
        renderStep();
      };
    });

    document.querySelector('.back-to-types').onclick = () => {
      renderTypeSelector();
    };
    
    if (window.MathJax) {
      MathJax.typesetPromise();
    }
  }

  // Agregar navegación con teclado
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft' && !document.getElementById('prev-btn').disabled) {
      prevStep();
    } else if (e.key === 'ArrowRight' && !document.getElementById('next-btn').disabled) {
      nextStep();
    } else if (e.key === 'h' && !document.getElementById('hint-btn').classList.contains('hidden')) {
      showHint();
    } else if (e.key === 'r' && !document.getElementById('restart-btn').classList.contains('hidden')) {
      restartQuiz();
    }
  });

  // Funciones globales para los botones del HTML
  window.nextStep = nextStep;
  window.prevStep = prevStep;
  window.restartQuiz = restartQuiz;

  // Inicializar
  renderTypeSelector();
  
  // Funciones de prueba
  function testTypeNavigation() {
    console.log("=== TESTING NAVEGACIÓN DE TIPOS ===");
    
    // Simular click en primera especie
    setTimeout(() => {
        const primeraBtn = document.querySelector('[data-type="primera"]');
        if (primeraBtn) {
            primeraBtn.click();
            console.log("✅ Click en 'Primera Especie': OK");
        }
    }, 1000);
    
    // Volver y probar segunda especie
    setTimeout(() => {
        const backBtn = document.querySelector('.back-to-types');
        if (backBtn) {
            backBtn.click();
            console.log("✅ Botón 'Volver': OK");
        }
    }, 2000);
  }

  // testTypeNavigation();

  function testQuizFlow() {
    console.log("=== TESTING FLUJO COMPLETO ===");
    
    // 1. Seleccionar tipo
    selectedType = 'primera';
    selectedExerciseIndex = 0;
    steps = exercisesByType.primera[0].steps;
    index = 0;
    userAnswers = Array(steps.length).fill(null);
    
    console.log(`✅ Configuración inicial: ${steps.length} pasos`);
    
    // 2. Simular respuestas
    for (let i = 0; i < Math.min(3, steps.length); i++) {
        userAnswers[i] = 0; // Respuesta A
        console.log(`✅ Respuesta simulada paso ${i+1}`);
    }
    
    // 3. Verificar progreso
    const progress = ((index + 1) / steps.length) * 100;
    console.log(`✅ Progreso calculado: ${progress}%`);
    
    return true;
  }

  // testQuizFlow();
});