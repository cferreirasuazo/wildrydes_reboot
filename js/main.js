import $ from "jquery";

(function () {
  var $html = $("html");
  $(".btn-menu").on("click", function (e) {
    e.preventDefault();
    $html.toggleClass("menu-opened");
  });
})();
