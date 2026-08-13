const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Done promise fetch execution!'), 1000);
  });
};
fetchData().then(data => console.log(data)); // Done!