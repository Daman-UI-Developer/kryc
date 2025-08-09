// Bottom-To-Top-Section
// Scroll Top To Bottom
$(document).on('click','#scrollToTop',function(){
$('html,body').animate({scrollTop:0},500);
return false;
});
//button control
$(document).scroll(function(e) {
var scrollPos = $(this).scrollTop();
if(scrollPos < 100){
$('#scrollToTop').addClass('scroll-hide');
}else{
$('#scrollToTop').removeClass('scroll-hide');
}
});
// Scroll Top To Bottom
// Bottom-To-Top-Section

//New-Section



//New-Section