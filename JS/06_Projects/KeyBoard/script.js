const insert = document.getElementById("table")
window.addEventListener('keydown', (e) => {
    insert.innerHTML += `
        <tr>
              <td>${e.key === " " ? "Space" : e.key}</td>
              <td>${e.keyCode}</td>
              <td>${e.code}</td>
            </tr>`
})