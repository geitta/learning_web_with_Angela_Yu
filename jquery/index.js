// $("h1").addClass("big-title margin-50")
// $("h1").removeClass("big-title margin-50") 

// $("h1").text("bye")
// $("button").text("dont click me")
// $("button").html("<em>hey</em>")

// console.log($("img").attr("img"))
// $("a").attr("href", "https://www.yahoo.com")
// console.log($("h1").attr("class"))

// $("h1").click(function() {
//     $("h1").css("color", "purple")
// })
// $("button").click(function() {
//     $("h1").css("color", "purple")
// })
// $("button").keypress(function(event) {
//     console.log(event.key)
// })
// $("input").keypress(function(event) {
//     $("h1").text(event.key)
// })

// $("button").on("click", function() {
//     $("h1").toggle()
// })
// $("button").on("click", function() {
//     $("h1").fadeOut()
// })
// $("button").on("click", function() {
//     $("h1").fadeIn()
// })
// $("button").on("click", function() {
//     $("h1").fadeToggle()
// })
// $("button").on("click", function() {
//     $("h1").slideToggle()
// })
// $("button").on("click", function() {
//     $("h1").animate({opacity: 0.5})
// })
$("button").on("click", function() {
    $("h1").slideUp().slideDown().animate({opacity: 0.5})
})