$(document).ready(function(){

  // 1. Welcome Message
  $("#welcomeBtn").click(function(){
    $("#welcomeMessage").text("Welcome to the page!");
  });

  // 2. Display Text in Button
  $("#displayBtn").click(function(){
    var inputText = $("#textInput").val();
    $(this).text(inputText);
  });

  // 3. Error Style on Focus Out
  $("#numberInput").blur(function(){
    var value = parseInt($(this).val());
    if (value > 10) {
      $(this).addClass("error");
    } else {
      $(this).removeClass("error");
    }
  });

  // 4. Arithmetic Operations
  function getValues() {
    return [parseFloat($("#num1").val()), parseFloat($("#num2").val())];
  }

  $("#addBtn").click(function(){
    let [a, b] = getValues();
    $("#result").text("Result: " + (a + b));
  });

  $("#subBtn").click(function(){
    let [a, b] = getValues();
    $("#result").text("Result: " + (a - b));
  });

  $("#mulBtn").click(function(){
    let [a, b] = getValues();
    $("#result").text("Result: " + (a * b));
  });

  $("#divBtn").click(function(){
    let [a, b] = getValues();
    if (b !== 0) {
      $("#result").text("Result: " + (a / b));
    } else {
      $("#result").text("Error: Division by zero");
    }
  });

});
