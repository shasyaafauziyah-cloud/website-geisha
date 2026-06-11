const form = document.getElementById("dataForm");
const dataResult = document.getElementById("dataResult");
const resultContent = document.getElementById("resultContent");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const alamat = document.getElementById("alamat").value;
    const tempatLahir = document.getElementById("tempatLahir").value;
    const tanggalLahir = document.getElementById("tanggalLahir").value;
    const telepon = document.getElementById("telepon").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const agama = document.getElementById("agama").value;

    const jk = document.querySelector('input[name="jk"]:checked');


    if(!jk){
        alert("⚠️ Pilih jenis kelamin terlebih dahulu!");
        return;
    }


    if(!/^[0-9]+$/.test(telepon)){
        alert("⚠️ Nomor telepon hanya boleh berisi angka!");
        return;
    }

    if(telepon.length < 10){
        alert("⚠️ Nomor telepon minimal 10 digit!");
        return;
    }

    let hobi = [];

    document
        .querySelectorAll('input[type="checkbox"]:checked')
        .forEach(function(item){

            hobi.push(item.value);

        });

    dataResult.style.display = "block";

    resultContent.innerHTML += `

    <div class="hasil-card">

        <p><b>Nama:</b> ${nama}</p>

        <p><b>Alamat:</b> ${alamat}</p>

        <p><b>Tempat Lahir:</b> ${tempatLahir}</p>

        <p><b>Tanggal Lahir:</b> ${tanggalLahir}</p>

        <p><b>Telepon:</b> ${telepon}</p>

        <p><b>Email:</b> ${email}</p>

        <p><b>Password:</b> ${password}</p>

        <p><b>Jenis Kelamin:</b> ${jk.value}</p>

        <p><b>Agama:</b> ${agama}</p>

        <p><b>Hobi:</b> ${hobi.join(", ")}</p>

    </div>

    `;

    alert(`🎉 Halo ${nama}!\n\nData kamu berhasil dikirim.`);

    form.reset();

});