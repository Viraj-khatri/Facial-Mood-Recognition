const video = document.getElementById("video")
    // start cam
    navigator.mediaDevices.getUserMedia({video:true})
    .then(stream => {
        video.srcObject = stream
    })
    // load models
    Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri("models"),
        faceapi.nets.faceLandmark68Net.loadFromUri("models"),
        faceapi.nets.faceExpressionNet.loadFromUri("models"),
    ]).then(startVideo)
function startVideo() {
    video.addEventListener("play", () => {
    const canvas = faceapi.createCanvasFromMedia(video)
    document.body.append(canvas)
    const displaySize = {
        width:video.videoWidth,
        height:video.videoHeight
    }
    faceapi.matchDimensions(canvas, displaySize)
    setInterval(async () => {
      const detections = await faceapi.detectAllFaces(
        video,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceLandmarks()
      .withFaceExpressions()
      const resized = faceapi.resizeResults(detections, displaySize)
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height)
      faceapi.draw.drawDetections(canvas, resized)
      faceapi.draw.drawFaceExpressions(canvas, resized)
    }, 100)
  })
    }
