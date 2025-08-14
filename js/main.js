async function loadJson(filePath) {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error('Network response was not ok.');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`Error loading JSON: ${error.message}`);
  }
}

const themeButton = document.querySelector('.theme-switcher');
const imgs = document.querySelector('.theme-icon');
const logo = document.querySelector('.logo');

themeButton.addEventListener('click', () => {
  if (imgs.src.includes('assets/images/icon-moon.svg')) {
    imgs.src = 'assets/images/icon-sun.svg';
    logo.src = 'assets/images/logo-white.svg';
    imgs.setAttribute('value', 'sun');
  } else if (imgs.src.includes('assets/images/icon-sun.svg')) {
    imgs.src = 'assets/images/icon-moon.svg';
    logo.src = 'assets/images/logo.svg';
    imgs.setAttribute('value', 'moon');
  } else {
    imgs.src = 'assets/images/icon-moon.svg';
  }
});

const filteredAll = document.querySelector('.all-list');
const filteredActive = document.querySelector('.active-list');
const filteredInactive = document.querySelector('.inactive-list');

document.addEventListener('DOMContentLoaded', () => {
  loadJson('data.json')
    .then((data) => {
      const itemContainer = document.querySelector('.extensions');
      let currentData = data;

      function renderItems(items) {
        itemContainer.innerHTML = '';

        items.forEach((item, index) => {
          const article = document.createElement('article');
          article.classList.add('container');
          article.setAttribute('data-label', `${item.name}`);
          article.setAttribute('data-id', item.id);
          article.innerHTML = `
              <div class="content">
                <img src="${item.logo}" alt="${item.name}" />

                <div class="dev-lens">
                  <h2>${item.name}</h2>
                  <p>
                   ${item.description}
                  </p>
                </div>
              </div>

              <div class="interactive-button">
                <button class="remove">Remove</button>
                <label class='toggle-switch'>
                <input type="checkbox" ${
                  item.isActive ? 'checked' : ''
                } data-index='${index}'>
                <span class='slider'></span>
                </label>
              </div>
      `;

          itemContainer.appendChild(article);
        });
      }

      renderItems(data);

      const filteredButtons = [filteredAll, filteredActive, filteredInactive];

      filteredButtons.forEach((button) => {
        button.addEventListener('click', () => {
          filteredButtons.forEach((btn) => btn.classList.remove('active'));
          button.classList.add('active');

          filteredAll.addEventListener('click', () => {
            renderItems(data);
          });

          filteredActive.addEventListener('click', () => {
            const activeItems = data.filter((item) => item.isActive);
            filteredAll.classList.remove('active');
            renderItems(activeItems);
          });

          filteredInactive.addEventListener('click', () => {
            const inactiveItems = data.filter((item) => !item.isActive);
            filteredAll.classList.remove('active');
            renderItems(inactiveItems);
          });
        });
      });

      itemContainer.addEventListener('change', (e) => {
        if (e.target.matches("input[type='checkbox']")) {
          const index = e.target.getAttribute('data-index');
          // const index = e.target.dataset.index;
          data[index].isActive = e.target.checked;
          console.log(data);
        }
      });

      // itemContainer.addEventListener('click', (e) => {
      //   if (e.target.matches('.remove')) {
      //     const article = e.target.closet('article');
      //     const id = article.getAttribute('data-id');
      //     data = data.filter((item) => item.id !== id);
      //     renderItems(data);
      //   }
      // });
      itemContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove')) {
          const index = e.target.getAttribute('data-index');
          e.target.closest('article').remove();
          data.splice(index, 1);
        }
      });
    })
    .catch((error) => {});
});

// document.addEventListener('DOMContentLoaded', () => {
//   loadJson(data.json)
//     .then((data) => {})
//     .catch((error) => {});
// });
