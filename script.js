var lb = document.getElementById('lb'),
    li = lb.querySelector('img');

document.querySelectorAll('.grid button').forEach(function (b) {
  b.addEventListener('click', function () {
    var i = b.querySelector('img');
    li.src = i.src;
    li.alt = i.alt;
    lb.classList.add('on');
  });
});

lb.addEventListener('click', function () {
  lb.classList.remove('on');
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') lb.classList.remove('on');
});