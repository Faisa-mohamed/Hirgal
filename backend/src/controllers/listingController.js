
import Listing from '../models/Listing.js';
import uploadImage from '../services/imageUploadService.js';

export async function listListings(req, res) {
  const filter = { available: true };

  if (req.query.type) filter.type = req.query.type;
  if (req.query.category) filter.category = req.query.category;

  if (req.query.q) {
    filter.$or = [
      { title: new RegExp(req.query.q, 'i') },
      { description: new RegExp(req.query.q, 'i') }
    ];
  }

  const listings = await Listing.find(filter)
    .populate('owner', 'name area isVerifiedSeller')
    .sort({ createdAt: -1 })
    .limit(100);

  res.json({ listings });
}

export async function getListing(req, res) {
  const listing = await Listing.findById(req.params.id)
    .populate('owner', 'name phone area isVerifiedSeller');

  if (!listing) {
    return res.status(404).json({ message: 'Listing not found.' });
  }

  res.json({ listing });
}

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
    price === undefined ||
    !Number.isFinite(Number(price)) ||
    Number(price) < 0
  ) {
    return res.status(400).json({
      message: 'Please complete all required listing fields.'
    });
  }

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
    price: Number(price),
    priceType,
    quantity: type === 'product' ? Number(quantity ?? 1) : 0,
    images: imageUrls,
    area: area || req.user.area,
    customRequests: customRequests === 'true' || customRequests === true
  });

  res.status(201).json({ listing });
}

export async function updateListing(req, res) {
  const listing = await Listing.findOne({
    _id: req.params.id,
    owner: req.user._id
  });

  if (!listing) {
    return res.status(404).json({ message: 'Listing not found.' });
  }

  const {
    type,
    title,
    category,
    description,
    price,
    priceType,
    quantity,
    area,
    customRequests,
    available
  } = req.body;

  if (type !== undefined) listing.type = type;
  if (title !== undefined) listing.title = title;
  if (category !== undefined) listing.category = category;
  if (description !== undefined) listing.description = description;

  if (price !== undefined) {
    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: 'Invalid price.' });
    }
    listing.price = Number(price);
  }

  if (priceType !== undefined) listing.priceType = priceType;
  if (quantity !== undefined) listing.quantity = Number(quantity);
  if (area !== undefined) listing.area = area;

  if (customRequests !== undefined) {
    listing.customRequests =
      customRequests === 'true' || customRequests === true;
  }

  if (available !== undefined) {
    listing.available = available === 'true' || available === true;
  }

  if (req.files?.length) {
    const uploadedImages = await Promise.all(
      req.files.map(file => uploadImage(file.buffer))
    );

    listing.images.push(...uploadedImages.map(image => image.url));
  }

  await listing.save();

  res.json({ listing });
}

export async function deleteListing(req, res) {
  const listing = await Listing.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id
  });

  if (!listing) {
    return res.status(404).json({ message: 'Listing not found.' });
  }

  res.json({ message: 'Listing deleted.' });
}

export async function mine(req, res) {
  const listings = await Listing.find({
    owner: req.user._id
  }).sort({ createdAt: -1 });

  res.json({ listings });
}
