let excellentCount = 0;
let goodCount = 0;
let improveCount = 0;
let totalCount = 0;

function evaluatePerformance(quality, efficiency, impact) {
  const total = quality + efficiency + impact;
  const average = total / 3;

  if (average >= 90) return "ممتاز";
  else if (average >= 75) return "جيد";
  else return "بحاجة لتحسين";
}

document.getElementById("calc").addEventListener("click", () => {
  const q = Number(document.getElementById("quality").value);
  const e = Number(document.getElementById("efficiency").value);
  const i = Number(document.getElementById("impact").value);
  const result = document.getElementById("result");

  // التحقق من القيم (بين 0 و 100 فقط)
  if (
    !Number.isFinite(q) || !Number.isFinite(e) || !Number.isFinite(i) ||
    q < 0 || q > 100 || e < 0 || e > 100 || i < 0 || i > 100
  ) {
    result.textContent = "أدخل قيمًا صحيحة بين 0 و 100";
    result.className = "";
    return;
  }

  const evaluation = evaluatePerformance(q, e, i);
  result.textContent = evaluation;

  if (evaluation === "ممتاز") {
    result.className = "excellent";
    excellentCount++;
  } else if (evaluation === "جيد") {
    result.className = "good";
    goodCount++;
  } else {
    result.className = "improve";
    improveCount++;
  }

  totalCount++;

  const now = new Date();
  const dateTime = now.toLocaleString("ar-SA");

  const tbody = document.getElementById("summaryBody");
  const row = document.createElement("tr");

  if (evaluation === "ممتاز") {
    row.className = "excellent-row";
  } else if (evaluation === "جيد") {
    row.className = "good-row";
  } else {
    row.className = "improve-row";
  }

  row.innerHTML = `
    <td>${dateTime}</td>
    <td>${q}</td>
    <td>${e}</td>
    <td>${i}</td>
    <td>${evaluation}</td>
  `;

  tbody.appendChild(row);
  document.getElementById("summary").style.display = "table";

  // تحديث الإحصائيات مع النسبة المئوية
  const excellentPercent = ((excellentCount / totalCount) * 100).toFixed(1);
  const goodPercent = ((goodCount / totalCount) * 100).toFixed(1);
  const improvePercent = ((improveCount / totalCount) * 100).toFixed(1);

  document.getElementById("excellentCount").textContent = `${excellentCount} (${excellentPercent}%)`;
  document.getElementById("goodCount").textContent = `${goodCount} (${goodPercent}%)`;
  document.getElementById("improveCount").textContent = `${improveCount} (${improvePercent}%)`;
  document.getElementById("stats").style.display = "block";

  // تحديث شريط التقدم
  document.getElementById("progressExcellent").style.width = `${excellentPercent}%`;
  document.getElementById("progressExcellent").textContent = `${excellentPercent}%`;
  document.getElementById("progressGood").style.width = `${goodPercent}%`;
  document.getElementById("progressGood").textContent = `${goodPercent}%`;
  document.getElementById("progressImprove").style.width = `${improvePercent}%`;
  document.getElementById("progressImprove").textContent = `${improvePercent}%`;
});

// زر التصدير إلى CSV
document.getElementById("export").addEventListener("click", () => {
  const rows = document.querySelectorAll("#summary tbody tr");
  if (rows.length === 0) {
    alert("لا توجد نتائج لتصديرها");
    return;
  }

  let csvContent = "التاريخ والوقت,الجودة,الكفاءة,التأثير,النتيجة\n";
  rows.forEach(row => {
    const cells = row.querySelectorAll("td");
    const values = Array.from(cells).map(cell => cell.textContent);
    csvContent += values.join(",") + "\n";
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "evaluations.csv";
  link.click();
});
