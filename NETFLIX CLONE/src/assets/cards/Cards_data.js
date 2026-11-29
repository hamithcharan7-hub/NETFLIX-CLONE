const files = import.meta.glob('./card*', { eager: true, import: 'default' });

const findImage = (id) => {
    const pattern = new RegExp(`/${id}(\\.(jpe?g|png|webp|avif))+$`, 'i');
    const path = Object.keys(files).find((key) => pattern.test(key));
    return path ? files[path] : null;
};

const movies = [
    ['card15', 'Salaar', 'https://www.youtube.com/embed/4GPvYMKtrtI'],
    ['card16', 'OG', 'https://www.youtube.com/embed/_8J8LwoVH_0'],
    ['card17', 'Pushpa 2: The Rule', 'https://www.youtube.com/embed/Q1NKMPhP8PY'],
    ['card1', 'Kung Fu Panda' ],
    ['card2', 'Squid Game'],
    ['card6', 'Lucifer'],
    ['card7', 'The Railway MEN'],
    ['card8', 'Young Sheldon'],
    ['card9', 'Sacred Games'],
    ['card10', 'Adipurush'],
    ['card11', 'Sukhee'],
    ['card12', 'Mission Ganj'],
    ['card13', 'Leo'],
    ['card14', 'All of Us Are Dead'],
];

const cards_data = movies.map(([id, name, videoUrl]) => {
    const image = findImage(id);
    if (!image) console.warn(`Image not found for ${name}: ${id}`);
    return { image, name, videoUrl };
});

export default cards_data;