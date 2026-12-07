// @todo: напишите здесь код парсера

function getMetaInfo () {
    const fullTitle = document.querySelector('title');
    const title = fullTitle.textContent.split('—')[0].trim();
    return {
        language: document.documentElement.lang,
        title: title,
        keywords: document.querySelector('meta[name="keywords"]').content.split(',').map(keyword => keyword.trim()),
        description: document.querySelector('meta[name="description"]').content,
        opengraph: {
            image: document.querySelector('meta[property="og:image"]').content,
            title: document.querySelector('meta[property="og:title"]').content,
            type: document.querySelector('meta[property="og:type"]').content
        }
    }
}

function getProductId() {
    const product = document.querySelector('.product');
    const productId = product.dataset.id;
    return productId;
}

function getProductInfo() {
    const product = document.querySelector('.product');
    const mainImage = product.querySelector('.preview figure img');
    const mainImageObject = {
        full: mainImage.src,
        alt: mainImage.alt
    }
    const additionalImages = product.querySelectorAll('.preview nav button img');
    const additionalImagesObjects = Array.from(additionalImages).map(img => ({
        full: img.src,
        alt: img.alt
    })).filter(img => img.full !== mainImageObject.full);

    return [mainImageObject, ...additionalImagesObjects];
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
    const category = document.querySelector('.tags .green').textContent.trim();
    const label = document.querySelector('.tags .blue').textContent.trim();
    const discount = document.querySelector('.tags .red').textContent.trim();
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
    const discountPercent = (discountAmount / getProductOldPrice()) * 100;
    return {
        amount: discountAmount,
        percent: discountPercent.toFixed(2)
    };
}

function getProductCurrency() {
    const currencySymbol = getProductPrice().replace(/[0-9.,\s]/g, '');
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
    const descriptionElement = document.querySelector('.description');
    return descriptionElement.textContent.trim();
}

function getProductData() {
    return {
        id: getProductId(),
        name: getProductName(),
        images: getProductInfo(),
        isLiked: isLiked(),
        tags: getProductTags(),
        price: getProductPrice(),
        oldPrice: getProductOldPrice(),
        discount: getProductDiscount(),
        currency: getProductCurrency(),
        properties: getProductProperties(),
        description: getProductDescription()
    };
}

function getSuggestedProducts() {
    const suggestedProducts = document.querySelector('.suggested .items');

    const product = Array.from(suggestedProducts.querySelectorAll('article')).map(article => ({
        image: article.querySelector('img').src,
        name: article.querySelector('h3').textContent.trim(),
        price: article.querySelector('b').textContent.trim(),
        currency: getProductCurrency(article.querySelector('b').textContent.trim()),
        description: article.querySelector('p').textContent.trim()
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
        title,
        description,
        author: {
            name: authorName,
            avatar: authorAvatar
        },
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