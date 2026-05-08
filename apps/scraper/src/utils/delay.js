function delay(min, max) {
  return new Promise(resolve => {
    const time = Math.floor(Math.random() * (max - min + 1) + min);
    setTimeout(resolve, time);
  });
}

module.exports = { delay };
