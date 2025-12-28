$(document).ready(function () {
  $(".g-item img").click(function () {
    $("#modalImage").attr("src", $(this).attr("src"));
    $("#imageModal").modal("show");
  });
});
