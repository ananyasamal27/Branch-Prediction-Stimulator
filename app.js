function simulate(type) {
  const seqInput = document.getElementById("sequence").value.trim().split(/\s+/);
  const seq = seqInput.map(s => s.toUpperCase());
  if (!seq.length || (seq.length === 1 && seq[0] === "")) {
    document.getElementById("accuracy").innerHTML = "<p>Please enter a sequence first.</p>";
    return;
  }

  let predictions = [];
  let correct = 0;
  let details = [];

  if (type === "static") {
    predictions = seq.map(() => "T");
    correct = seq.filter(s => s === "T").length;
    details = seq.map((actual, i) => `#${i + 1}: Predict=T, Actual=${actual}`);
  }

  if (type === "1bit") {
    let state = "T";
    seq.forEach((actual, i) => {
      predictions.push(state);
      details.push(`#${i + 1}: Predict=${state}, Actual=${actual}`);
      if (actual !== state) state = state === "T" ? "N" : "T";
    });
    correct = seq.filter((v, i) => v === predictions[i]).length;
  }

  if (type === "2bit") {
    let counter = 3; // 00=StrongN, 01=WeakN, 10=WeakT, 11=StrongT
    seq.forEach((actual, i) => {
      const predict = counter >= 2 ? "T" : "N";
      predictions.push(predict);
      details.push(`#${i + 1}: Predict=${predict}, Actual=${actual} | Counter=${counter}`);
      if (actual === "T" && counter < 3) counter++;
      if (actual === "N" && counter > 0) counter--;
    });
    correct = seq.filter((v, i) => v === predictions[i]).length;
  }

  const accuracy = ((correct / seq.length) * 100).toFixed(2);
  
  document.getElementById("traceDisplay").innerHTML = `<strong>Trace:</strong> ${seq.join(" ")}`;
  document.getElementById("predictorState").innerHTML = `<strong>Predictions:</strong> ${predictions.join(" ")}`;
  document.getElementById("accuracy").innerHTML = `
    <strong>${type.toUpperCase()} Predictor</strong><br>
    Accuracy: <span style="color:#ffa7ee">${accuracy}%</span><br><br>
    ${details.join("<br>")}
  `;
}
