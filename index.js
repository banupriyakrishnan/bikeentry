let submit = document.getElementById("submit")
let temp = 1

submit.addEventListener("click", function(e) {

    e.preventDefault(); // prevent form reload

    let username = document.getElementById("username").value
    let bikenum = document.getElementById("bikenumber").value
    let checkin = document.getElementById("checkin").value
    let checkout = document.getElementById("checkout").value

    if(username !== "" && bikenum !== "" && checkin !== "" && checkout !== "") {

        let tbody = document.getElementById("tablebody")

        let row = document.createElement("tr")

        row.innerHTML = `
            <td>${temp}</td>
            <td>${username}</td>
            <td>${bikenum}</td>
            <td>${checkin}</td>
            <td>${checkout}</td>
        `

        tbody.appendChild(row)

        temp++

        // clear fields
        document.getElementById("username").value = ""
        document.getElementById("bikenumber").value = ""
        document.getElementById("checkin").value = ""
        document.getElementById("checkout").value = ""
    }

})