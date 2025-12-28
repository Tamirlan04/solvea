$(document).ready(function () {

  $(".product-card").on("click", function () {
    const videoSrc = $(this).data("video");

    $("#modalVideo")
      .attr("src", videoSrc)
      .get(0).play();

    $("#videoModal").modal("show");
  });

  $("#videoModal").on("hidden.bs.modal", function () {
    const video = $("#modalVideo").get(0);
    video.pause();
    video.currentTime = 0;
    $("#modalVideo").attr("src", "");
  });

});
