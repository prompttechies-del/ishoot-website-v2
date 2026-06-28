const { instagramGetUrl } = require('instagram-url-direct');

async function run() {
  try {
    const res = await instagramGetUrl('https://www.instagram.com/reel/DaIytp9pF7m/');
    console.log(JSON.stringify(res, null, 2));
  } catch (err) {
    console.error(err);
  }
}
run();
