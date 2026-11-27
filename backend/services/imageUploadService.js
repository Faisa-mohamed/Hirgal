export async function createListing(req, res) {
  const {
    type,
    title,
    category,
    description,
    price,
    priceType,
    quantity,
    area,
    customRequests
  } = req.body;

  if (
    !['product', 'service'].includes(type) ||
    !title ||
    !category ||
    !description ||
    price === undefined
  ) {
    return res.status(400).json({
      message: 'Please complete all required listing fields.'
    });
  }

  // Upload received images to Cloudinary
  const uploadedImages = await Promise.all(
    (req.files || []).map(file => uploadImage(file.buffer))
  );

  const imageUrls = uploadedImages.map(image => image.url);

  const listing = await Listing.create({
    owner: req.user._id,
    type,
    title,
    category,
    description,
    price,
    priceType,
    quantity: type === 'product' ? quantity : 0,
    images: imageUrls,
    area: area || req.user.area,
    customRequests
  });

  res.status(201).json({ listing });
}