
    var i = 0
    var spotImg = document.getElementById("spotImg")
    var nextBtn = document.getElementById("nextBtn")
    var names = data.spotLightApps.appNames

    var images = ["./images/ABSpace.png", "./images/freshPaint.png", "./images/cutTheRope.png", "./images/twitterBlueTweety.png", "./images/crossyRoad.png"]
    function nextImage() {
        spotImg.src = images[i++]
        if (i == images.length) {
            i = 0
        }
    }
    nextBtn.addEventListener("onclick", nextImage())
    setInterval(nextImage(), 1000)

