input.onPinPressed(TouchPin.P0, function () {
    serial.writeValue("Jogar bola ou esportes", 1)
})
input.onPinPressed(TouchPin.P2, function () {
    serial.writeValue("Brincar de outra coisa", 1)
})
input.onPinPressed(TouchPin.P1, function () {
    serial.writeValue("Conversar com os amigos", 1)
})
