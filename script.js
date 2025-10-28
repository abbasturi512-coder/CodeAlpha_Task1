function append(value) {
  document.getElementById("result").value += value;
}

function clearResult() {
  document.getElementById("result").value = "";
}

function deleteChar() {
  let current = document.getElementById("result").value;
  document.getElementById("result").value = current.slice(0, -1);
}

function calculate() {
  try {
    let result = eval(document.getElementById("result").value);
    document.getElementById("result").value = result;
  } catch (e) {
    document.getElementById("result").value = "Error";
  }
}
