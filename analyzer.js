function analyzeLogs() {
  const logs = document.getElementById("logInput").value;

  let output = "DTB-Bug 2.0 Summary\n";
  output += "------------------\n";

  if (logs.includes("CPU_ISI")) {
    output += "Component: Aurix\n";
    output += "Priority: High\n";
    output += "Label: AV-Platform-Issue\n";
  } else {
    output += "Component: System\n";
    output += "Priority: Low\n";
  }

  document.getElementById("output").innerText = output;
}
