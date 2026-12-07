// @todo: напишите здесь код парсера

function getMetaInfo () {
    const fullTitle = document.querySelector('title');
    const title = fullTitle.textContent.split('—')[0].trim();
    return {
        title: title,
        description: document.querySelector('meta[name="description"]').content,
        keywords: document.querySelector('meta[name="keywords"]').content.split(',').map(keyword => keyword.trim()),
        language: document.documentElement.lang,
        opengraph: {
            title: document.querySelector('meta[property="og:title"]').content.split('—')[0].trim(),
            image: document.querySelector('meta[property="og:image"]').content,
            type: document.querySelector('meta[property="og:type"]').content
        }
    }
}

function getProductId() {
    const product = document.querySelector('.product');
    const productId = product.dataset.id;
    return productId;
}

function getProductImage() {
    const product = document.querySelector('.product');
    const images = product.querySelectorAll('.preview nav button img');
    const imagesObjects = Array.from(images).map(img => ({
        preview: img.src,
        full: img.dataset.src,
        alt: img.alt
    }));

    return imagesObjects;
}

function isLiked() {
    const likeButton = document.querySelector('.product .preview .like');
    return likeButton.classList.contains('active');
}

function getProductName() {
    const productName = document.querySelector('.product .about .title');
    return productName.textContent.trim();
}

function getProductTags() {
    const category = [document.querySelector('.tags .green').textContent.trim()];
    const label = [document.querySelector('.tags .blue').textContent.trim()];
    const discount = [document.querySelector('.tags .red').textContent.trim()];
    return { category, label, discount };
}

function getProductPrice() {
    const price = document.querySelector('.product .about .price');
    return price.firstChild.textContent.replace(/[^\d.,]/g, '').trim();
}

function getProductOldPrice() {
    const oldPrice = document.querySelector('.price span');
    return oldPrice.textContent.replace(/[^\d.,]/g, '').trim();
}

function getProductDiscount() {
    const discountAmount = getProductOldPrice() - getProductPrice();

    return discountAmount;
}

function getDiscountPercent() {
    const discountPercent = (getProductDiscount() / getProductOldPrice()) * 100;

    return `${discountPercent.toFixed(2)}%`;
}

function getProductCurrency() {
    const price = document.querySelector('.product .about .price');
    const currencySymbol = price.firstChild.textContent.replace(/[0-9.,\s]/g, '');
    if (currencySymbol === '₽') {
        return 'RUB';
    } else if (currencySymbol === '$') {
        return 'USD';
    } else if (currencySymbol === '€') {
        return 'EUR';
    }
}

function getProductProperties() {
    const properties = {};
    const propertyElements = document.querySelectorAll('.properties li');

    propertyElements.forEach(li => {
        const span = li.querySelectorAll('span');
        const key = span[0].textContent.trim();
        const value = span[1].textContent.trim();

        properties[key] = value;
    })
    return properties;
}

function getProductDescription() {
    const description = document.querySelector('.description');
    return description.innerHTML;
}

function getProductData() {
    return {
        id: getProductId(),
        name: getProductName(),
        isLiked: isLiked(),
        tags: getProductTags(),
        price: Number(getProductPrice()),
        oldPrice: Number(getProductOldPrice()),
        discount: getProductDiscount(),
        discountPercent: getDiscountPercent(),
        currency: getProductCurrency(),
        properties: getProductProperties(),
        description: getProductDescription(),
        images: getProductImage()
    };
}

function getSuggestedProducts() {
    const suggestedProducts = document.querySelector('.suggested .items');

    const product = Array.from(suggestedProducts.querySelectorAll('article')).map(article => ({
        name: article.querySelector('h3').textContent.trim(),
        description: article.querySelector('p').textContent.trim(),
        image: article.querySelector('img').src,
        price: article.querySelector('b').textContent.replace(/[^\d.,]/g, '').trim(),
        currency: getProductCurrency(article.querySelector('b').textContent.trim()),
    }))
    return product;
}

function getReviews() {
    const reviews = document.querySelector('.reviews .items');

    const review = Array.from(reviews.querySelectorAll('article')).map(article => {
        const stars = article.querySelectorAll('.rating .filled');
        const rating = stars.length;

        const title = article.querySelector('.title').textContent.trim();

        const description = article.querySelector('p').textContent.trim();

        const author = article.querySelector('.author');
        const authorName = author.querySelector('span').textContent.trim();
        const authorAvatar = author.querySelector('img').src;

        const date = article.querySelector('i').textContent.trim();
        const dateFormat = date.replace(/\//g, '.');

        return {
        rating,
        author: {
            avatar: authorAvatar,
            name: authorName
        },
        title,
        description,
        date: dateFormat
    };
    })
    
    return review;
}



function parsePage() {
    return {
        meta: getMetaInfo(),
        product: getProductData(),
        suggested: getSuggestedProducts(),
        reviews: getReviews()
    };
}

window.parsePage = parsePage;