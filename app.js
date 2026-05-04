const form = document.getElementById("formAluno");
const foto = document.getElementById("foto");
const preview = document.getElementById("preview");

let dados = { A: 0, B: 0, C: 0 };

// preview imagem
foto.addEventListener("change", e => {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = () => preview.src = reader.result;
  reader.readAsDataURL(file);
});

// gráfico
const ctx = document.getElementById("grafico");

const chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["A", "B", "C"],
    datasets: [{
      label: "Alunos",
      data: [0,0,0],
      backgroundColor: ["#ff4fd8","#7a00ff","#ffcc00"]
    }]
  }
});

form.addEventListener("submit", e => {
  e.preventDefault();

  const turma = document.getElementById("turma").value;

  if (turma) {
    dados[turma]++;
    chart.data.datasets[0].data = [dados.A, dados.B, dados.C];
    chart.update();
  }

  form.reset();
  preview.src = "";
});