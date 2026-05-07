console.log("PKBM SINAR BARU");

function shareWebsite(){

  const shareData = {
    title: 'PKBM SINAR BARU',
    text: 'Website PKBM SINAR BARU',
    url: 'https://pkbmsinarbaruv1.vercel.app/'
  };

  // kalau browser support share
  if(navigator.share){

    navigator.share(shareData);

  }else{

    navigator.clipboard.writeText(
      'https://pkbmsinarbaruv1.vercel.app/'
    );

    alert("✨ Link PKBM berhasil disalin ✨");
  }

}