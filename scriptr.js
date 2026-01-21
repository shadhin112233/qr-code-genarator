qrText = document.getElementById("qrtext")
qrImg = document.getElementById("qrImg")
ImgBox = document.getElementById("imgBox")

function generate(){
    qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;
     ImgBox.classList.add("image-box")


}