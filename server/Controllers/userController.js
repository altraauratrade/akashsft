// userController.js

const mongoose = require('mongoose');
const User = require('../Model/User');
const CopyTrade = require('../Model/CopyTrade');
const Wallet = require("../Model/walletAddress")
const Order = require('../Model/order');
const Deposit = require("../Model/depositSchema")
const Withdraw = require("../Model/widthdrawSchema")
const Verify  = require("../Model/verifySchema")
const Upgrade = require("../Model/upgradeSchema")
const Signal = require("../Model/signal")
const Livetrading = require("../Model/livetradingSchema")
const stockTrade   = require("../Model/stockTrade")
const Affliate = require("../Model/affiliate")
const jwt = require('jsonwebtoken');
// const nodemailer = require('nodemailer');
const validator = require('validator');
const fs = require('fs');
const fsPromises = require('fs').promises;
const cloudinary = require('cloudinary').v2;


// Configure Cloudinary (add your credentials in .env)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});


// Unified handleErrors function
const handleErrors = (err) => {
    let errors = {
        firstname: '',
        lastname: '',
        fullname: '',
        username: '',
        email: '',
        tel: '',
        country: '',
        state: '',
        password: '',
        accountType: '',
        plan: '',
    };

    console.log('Handling error:', err.message, err.code); // Debug log

    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        console.log('Duplicate key error on field:', field, 'with value:', err.keyValue[field]);
        
        switch (field) {
            case 'email':
                errors.email = 'That email is already registered';
                break;
            case 'username':
                errors.username = 'That username is already taken';
                break;
            case 'firstname':
                errors.firstname = 'A user with that first name already exists';
                break;
            case 'lastname':
                errors.lastname = 'A user with that last name already exists';
                break;
            case 'fullname':
                errors.fullname = 'This full name combination is already registered';
                errors.firstname = 'This name combination is already taken';
                break;
            case 'fisrtname': // Handle the typo index
                errors.firstname = 'Registration error - please try a different first name';
                break;
            default:
                errors.email = `Field "${field}" already exists. Please try different values.`;
        }
        return errors;
    }

    if (err.name === 'ValidationError') {
        // Handle Mongoose validation errors
        Object.values(err.errors).forEach(({ properties, message, path }) => {
            if (properties && properties.path) {
                errors[properties.path] = properties.message;
            } else {
                errors[path || 'email'] = message || 'Validation error';
            }
        });
        return errors;
    }

    if (err.message.includes('user validation failed')) {
        Object.values(err.errors).forEach(({ properties }) => {
            if (properties && properties.path) {
                errors[properties.path] = properties.message;
            }
        });
        return errors;
    }

    // Handle custom error messages
    switch (err.message) {
        case 'incorrect email':
            errors.email = 'Incorrect email';
            break;
        case 'incorrect password':
            errors.password = 'Incorrect password';
            break;
        case 'Your account is not verified. Please verify it or create another account.':
            errors.email = err.message;
            break;
        case 'Your account is suspended. If you believe this is a mistake, please contact support at support@akashft.com':
            errors.email = err.message;
            break;
        case 'All fields are required':
            errors.firstname = 'All fields are required';
            break;
        case 'Passwords do not match':
            errors.password = 'Passwords do not match';
            break;
        case 'Invalid email format':
            errors.email = 'Invalid email format';
            break;
        case 'First name and last name cannot be empty':
            errors.firstname = 'First name and last name cannot be empty';
            break;
        case 'Invalid plan selected':
            errors.plan = 'Invalid plan selected';
            break;
        default:
            if (err.message.includes('nodemailer') || err.message.includes('SMTP')) {
                errors.email = 'Failed to send email. Please try again later or contact support.';
            } else {
                errors.email = 'An unexpected error occurred. Please try again or contact support.';
            }
    }

    return errors;
};

const maxAge = 3 * 24 * 60 * 60;
const createToken = (id) => {
    return jwt.sign({ id }, 'piuscandothis', { expiresIn: maxAge });
};



// Routes
module.exports.indexPage = (req, res) => {
  res.render("index");
};

module.exports.aboutPage = (req, res) => {
  res.render("about");
};

module.exports.contactPage = (req, res) => {
  res.render("contact");
};

module.exports.privacyPage = (req, res) => {
  res.render("privacy-policy");
};

module.exports.termsPage = (req, res) => {
  res.render("index");
};

module.exports.forex_disclaimerPage = (req, res) => {
  res.render("forex-disclaimer");
};

module.exports.trading_challengesPage = (req, res) => {
  res.render("trading-challenges");
};

module.exports.income_disclosurePage = (req, res) => {
  res.render("income-disclosure");
};

module.exports.registerPage = (req, res) => {
  res.render("register");
};


module.exports.registerPage_post = async (req, res) => {
    try {
        const { firstname, lastname, email, tel, username, dob, state, country, password, confirmPassword } = req.body;

        console.log('Registration attempt:', { firstname, email, username }); // Debug log

        // Validate all required fields (plan, accountType, payment no longer required)
        if (!firstname || !lastname || !email || !tel || !username || !dob || !state || !country || !password) {
            throw Error('All fields are required');
        }

        if (password !== confirmPassword) {
            throw Error('Passwords do not match');
        }

        // Validate firstname and lastname are strings and not empty after trimming
        const cleanFirstName = firstname.toString().trim();
        const cleanLastName = lastname.toString().trim();
        
        if (cleanFirstName.length === 0 || cleanLastName.length === 0) {
            throw Error('First name and last name cannot be empty');
        }

        // Create fullname from firstname and lastname
        const fullname = `${cleanFirstName} ${cleanLastName}`.toLowerCase().trim();

        console.log('Creating user with data:', { 
            fullname, 
            firstname: cleanFirstName.toLowerCase().trim(), 
            lastname: cleanLastName.toLowerCase().trim(),
            email: email.toLowerCase().trim(),
            username: username.toLowerCase().trim()
        });

        // Create user - no plan or payment required; account pending admin approval
        const user = await User.create({
            fullname: fullname,
            firstname: cleanFirstName.toLowerCase().trim(),
            lastname: cleanLastName.toLowerCase().trim(),
            email: email.toLowerCase().trim(),
            tel: tel.toString().trim(),
            username: username.toLowerCase().trim(),
            dob: new Date(dob),
            state: state.toString().trim(),
            country: country.toString().trim(),
            accountType: 'customer',
            password: password,
            isApproved: false,
        });

        console.log('User created successfully:', user._id);

        const wallet = await Wallet.create({ owner: user._id });
        user.wallets.push(wallet._id);
        await user.save();

        console.log('Wallet created and linked:', wallet._id);

        const token = createToken(user._id);
        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });

        res.status(201).json({ user });
    } catch (err) {
        console.error('Registration error:', err);
        
        // Enhanced error logging for debugging
        if (err.code === 11000) {
            console.error('Duplicate key error details:', {
                code: err.code,
                keyPattern: err.keyPattern,
                keyValue: err.keyValue,
                message: err.message
            });
        }
        
        const errors = handleErrors(err);
        req.flash('error', errors.email || errors.firstname || errors.lastname || 'Registration failed');
        res.status(400).json({ errors });
    }
};


module.exports.checkoutPage = async (req, res) => {
    res.render('checkout', { messages: req.flash() });
};

module.exports.completePurchase = async (req, res) => {
    try {
        const { payType, promoCode, userInfo, plan, title, price, priceValue } = req.body;
        const user = await User.findById(userInfo._id);
        if (!user) {
            throw Error('User not found');
        }

        user.payType = payType;
        await user.save();

        const wallet = await Wallet.findOne({ owner: user._id });
        if (!wallet) {
            throw Error('Wallet not found');
        }

        let walletAddress, qrCode, totalAmount;
        switch (payType) {
            case 'btc':
                walletAddress = wallet.btc_address;
                qrCode = wallet.btc_image || 'https://ik.imagekit.io/d0i3lyvfm/btc.jpeg';
                totalAmount = priceValue === 149 ? '0.00128681 (BTC)' :
                             priceValue === 749 ? '0.00643405 (BTC)' :
                             priceValue === 999 ? '0.00857873 (BTC)' :
                             '0.02573620 (BTC)';
                break;
            case 'eth':
                walletAddress = wallet.eth_address;
                qrCode = wallet.eth_image || '#';
                totalAmount = priceValue === 149 ? '0.045 (ETH)' :
                             priceValue === 749 ? '0.225 (ETH)' :
                             priceValue === 999 ? '0.300 (ETH)' :
                             '0.900 (ETH)';
                break;
            case 'usdt':
                walletAddress = wallet.usdt_address;
                qrCode = wallet.usdt_image || 'https://ik.imagekit.io/d0i3lyvfm/usdt.jpeg';
                totalAmount = `$${priceValue}.00 (USDT)`;
                break;
            case 'cashapp':
                walletAddress = wallet.cashapp;
                qrCode = wallet.cashapp_image || 'data:image/png;base64,...';
                totalAmount = `$${priceValue}.00`;
                break;
            case 'paypal':
                walletAddress = wallet.paypal;
                qrCode = wallet.paypal_image || 'data:image/png;base64,...';
                totalAmount = `$${priceValue}.00`;
                break;
            default:
                throw Error('Invalid payment type');
        }

        const orderNumber = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;
        const order = await Order.create({
            user: user._id,
            plan: plan, // Use the plan identifier directly
            title: title,
            price: price,
            priceValue: priceValue,
            payType,
            orderNumber,
        });

        res.status(200).json({
            user,
            paymentDetails: { walletAddress, qrCode, totalAmount },
            orderNumber,
            payType,
        });
    } catch (err) {
        console.error('Payment error:', err);
        const errors = handleErrors(err);
        req.flash('error', errors.email || 'Payment failed');
        res.status(400).json({ message: errors.email || 'Payment failed' });
    }
};

module.exports.checkApproval = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            throw Error('User not found');
        }
        res.status(200).json({ isApproved: user.isApproved });
    } catch (err) {
        console.error('Approval check error:', err);
        const errors = handleErrors(err);
        req.flash('error', errors.email || 'Failed to check approval status');
        res.status(400).json({ message: errors.email || 'Failed to check approval status' });
    }
};

module.exports.getFlashMessages = (req, res) => {
    const messages = {
        error: req.flash('error'),
        success: req.flash('success'),
        info: req.flash('info'),
        warning: req.flash('warning')
    };
    
    // Clean up empty arrays
    Object.keys(messages).forEach(key => {
        if (Array.isArray(messages[key]) && messages[key].length === 0) {
            messages[key] = [];
        }
    });
    
    res.json(messages);
};

// Other routes remain unchanged
module.exports.loginPage = (req, res) => {
  // Check for flash messages and pass them to the view
  const messages = req.flash();
  res.render("login", { messages });
};

module.exports.loginPage_post = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log('Login attempt:', { email }); // Debug log
        
        const user = await User.login(email, password);
        
        const token = createToken(user._id);
        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
        
        // Flash success message
        req.flash('success', `Welcome back, ${user.firstname}!`);
        
        // Determine redirect based on email
        const redirectUrl = user.email === 'support@akashsft.com' ? '/adminRoute' : '/dashboard';
        
        // Store redirect URL in session for frontend to use
        req.session.redirectUrl = redirectUrl;
        
        console.log(`Login successful for ${user.email}, redirecting to: ${redirectUrl}`);
        
        res.status(200).json({ 
            user,
            redirectUrl,
            message: `Welcome back, ${user.firstname}!`
        });
        
    } catch (err) {
        console.error('Login error:', err.message);
        
        // Flash error message
        const errorMessage = err.message;
        req.flash('error', errorMessage);
        
        const errors = handleErrors(err);
        res.status(400).json({ 
            errors,
            message: errorMessage 
        });
    }
};

module.exports.loginAdmin = (req, res) => {
  res.render('loginAdmin');
};

module.exports.dashboardPage = (req, res) => {
  res.render('dashboard');
};

module.exports.verifyPage = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).send('User not found');
        }
        res.render("verify", { user, kycVerified: user.kycVerified });
    } catch (error) {
        res.status(500).send('Server error');
    }
};

module.exports.verifyPage_post = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        if (user.kycVerified) {
            return res.status(400).json({ error: 'User already verified' });
        }

        const {
            email, username, fullname, city, gender, dob,
            marital_status, age, address
        } = req.body;

        // Log the received form data for debugging
        console.log('Received form data:', {
            email, username, fullname, city, gender, dob,
            marital_status, age, address
        });

        // Validate required fields (allow non-empty strings)
        if (!email?.trim() || !username?.trim() || !fullname?.trim() || !city?.trim() || !gender?.trim() || !dob?.trim() || !marital_status?.trim() || !age?.trim() || !address?.trim()) {
            return res.status(400).json({ error: 'All fields are required and must not be empty' });
        }

        // Handle file uploads
        if (!req.files['idcardFront'] || !req.files['idcardBack']) {
            return res.status(400).json({ error: 'Both ID card images are required' });
        }

        // Get file paths from Multer disk storage
        const frontFilePath = req.files['idcardFront'][0].path;
        const backFilePath = req.files['idcardBack'][0].path;

        let idcardFront = null;
        let idcardBack = null;

        // Upload front ID to Cloudinary
        try {
            const frontResult = await cloudinary.uploader.upload(frontFilePath, {
                folder: 'verifications/front',
                resource_type: 'image'
            });
            idcardFront = frontResult.secure_url;
            fs.unlinkSync(frontFilePath); // Delete local file
        } catch (error) {
            console.error('Error uploading front ID to Cloudinary:', error);
            fs.unlinkSync(frontFilePath); // Delete local file on error
            return res.status(500).json({ error: 'Failed to upload front ID image' });
        }

        // Upload back ID to Cloudinary
        try {
            const backResult = await cloudinary.uploader.upload(backFilePath, {
                folder: 'verifications/back',
                resource_type: 'image'
            });
            idcardBack = backResult.secure_url;
            fs.unlinkSync(backFilePath); // Delete local file
        } catch (error) {
            console.error('Error uploading back ID to Cloudinary:', error);
            fs.unlinkSync(backFilePath); // Delete local file on error
            return res.status(500).json({ error: 'Failed to upload back ID image' });
        }

        // Log the Cloudinary URLs for debugging
        console.log('Cloudinary URLs:', { idcardFront, idcardBack });

        // Create new verification document
        const verification = new Verify({
            email,
            username,
            fullname,
            city,
            gender,
            dateofBirth: dob,
            marital: marital_status,
            age,
            address,
            image: idcardFront,
            backImage: idcardBack,
            owner: user._id
        });

        await verification.save();

        // Update user's verified array and kycVerified status
        user.verified.push(verification._id);
        user.kycVerified = true;
        await user.save();

        res.status(200).json({ message: 'Verification submitted successfully' });
    } catch (error) {
        console.error('Error in verifyPage_post:', error);
        // Attempt to clean up any files in case of error
        if (req.files['idcardFront']) {
            fs.unlinkSync(req.files['idcardFront'][0].path);
        }
        if (req.files['idcardBack']) {
            fs.unlinkSync(req.files['idcardBack'][0].path);
        }
        res.status(500).json({ error: 'Server error: ' + error.message });
    }
};


module.exports.depositPage = async (req, res) => {
    try {
        const wallet = await Wallet.findOne(); // Fetch wallet details
        res.render('deposit', { wallet });
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error loading deposit page');
        res.render('deposit', { wallet: null, });
    }
};

module.exports.depositPage_post = async (req, res) => {
    try {
        const { id } = req.params;
        const { depositmethod, amount } = req.body;

        // Validate inputs
        if (!depositmethod) {
            return res.status(400).json({ error: 'Please select a payment method.' });
        }
        if (!amount || isNaN(amount) || parseFloat(amount) < 5) {
            return res.status(400).json({ error: 'Amount must be at least $5.' });
        }

        // Store deposit data in session
        req.session.deposit = { type: depositmethod, amount };

        res.status(200).json({ success: true, message: 'Deposit initiated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports.paymentPage = async (req, res) => {
    try {
        const { type, amount } = req.session.deposit || {};
        if (!type || !amount) {
            req.flash('error', 'No deposit data found.');
            return res.redirect('/deposit');
        }
        const wallet = await Wallet.findOne(); // Fetch wallet details
        res.render('payment', { wallet, depositType: type, depositAmount: amount });
    } catch (error) {
        console.error(error);
        req.flash('error', 'Error loading payment page');
        res.redirect('/deposit');
    }
};


module.exports.paymentPage_post = async (req, res) => {
    try {
        console.log('=== DEPOSIT POST DEBUG START ===');
        const { id } = req.params;
        const { narration } = req.body;
        const sessionData = req.session.deposit || {};

        if (!sessionData.type || !sessionData.amount) {
            return res.status(400).json({ error: 'No deposit data found in session.' });
        }

        const user = await User.findById(id);
        if (!user) return res.status(404).json({ error: 'User not found.' });

        if (!req.file) return res.status(400).json({ error: 'Please upload a proof of payment.' });

        const result = await cloudinary.uploader.upload(req.file.path);
        fs.unlinkSync(req.file.path);

        const deposit = new Deposit({
            type: sessionData.type,
            amount: sessionData.amount.toString(),
            image: result.secure_url,
            narration: narration || 'Payment',
            owner: user._id,
            status: 'pending'
        });

        await deposit.save();
        user.deposits.push(deposit._id);
        await user.save();

        req.session.deposit = null;

        console.log('=== DEPOSIT SUCCESS - REDIRECTING TO TRANSACTIONS ===');

        return res.status(200).json({ 
            success: true, 
            message: 'Deposit submitted successfully',
            redirectTo: `/transactions/${id}` 
        });

    } catch (error) {
        console.error('Deposit Error:', error);
        res.status(500).json({ error: 'Error submitting deposit' });
    }
};

module.exports.withdrawPage = (req, res) => {
  res.render("withdraw");
};


module.exports.withdrawPage_post = async (req, res) => {
    try {
        console.log('=== WITHDRAW POST DEBUG START ===');
        const id = req.params.id;

        if (!id || !mongoose.Types.ObjectId.isValid(id)) {
            console.log('Invalid User ID');
            req.flash('error', 'Invalid user ID');
            return res.redirect('/withdraw');
        }

        const user = await User.findById(id);
        if (!user) {
            console.log('User not found');
            req.flash('error', 'User not found');
            return res.redirect('/withdraw');
        }

        console.log('User found. Current withdraws:', user.withdraws?.length || 0);

        const { 
            withdrawalmethod, amount, narration,
            bitcoin_address, ethereum_address, usdt_address,
            cashapp_tag, paypal_email,
            bank_name, account_number, country, swift_code 
        } = req.body;

        const availableBalance = parseFloat(user.available || 0);
        const withdrawalAmount = parseFloat(amount);

        if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
            req.flash('error', 'Invalid withdrawal amount');
            return res.redirect('/withdraw');
        }

        if (withdrawalAmount > availableBalance) {
            req.flash('error', 'Insufficient balance for withdrawal');
            return res.redirect('/withdraw');
        }

        const withdrawData = {
            amount: withdrawalAmount,
            type: withdrawalmethod,
            narration: narration || 'Withdrawal Request',
            owner: user._id,
            status: 'pending'
        };

        if (withdrawalmethod === 'Bitcoin') withdrawData.walletAddress = bitcoin_address;
        else if (withdrawalmethod === 'Ethereum') withdrawData.walletAddress = ethereum_address;
        else if (withdrawalmethod === 'USDT') withdrawData.walletAddress = usdt_address;
        else if (withdrawalmethod === 'CashApp') withdrawData.cashAppTag = cashapp_tag;
        else if (withdrawalmethod === 'PayPal') withdrawData.paypalEmail = paypal_email;
        else if (withdrawalmethod === 'Bank Transfer') {
            withdrawData.bankDetails = { bankName: bank_name, accountNumber: account_number, country, swiftCode: swift_code };
        }

        const withdrawal = new Withdraw(withdrawData);
        await withdrawal.save();
        console.log('Withdrawal saved with ID:', withdrawal._id);

        user.available = (availableBalance - withdrawalAmount).toFixed(2);
        user.withdraws.push(withdrawal._id);
        await user.save();

        console.log('User updated. New withdraws count:', user.withdraws.length);
        console.log('=== WITHDRAW SUCCESS ===');

        req.flash('success', 'Withdrawal request submitted successfully');
        return res.redirect(`/transactions/${id}`);

    } catch (error) {
        console.error('=== WITHDRAW ERROR ===', error);
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message).join(', ');
            req.flash('error', `Validation error: ${messages}`);
        } else {
            req.flash('error', 'Error submitting withdrawal request');
        }
        res.redirect('/withdraw');
    }
};

module.exports.transactionsPage = async (req, res) => {
    try {

        const id = req.params.id;

        const user = await User.findById(id).lean();

        if (!user) {
            req.flash('error', 'User not found');
            return res.redirect('/dashboard');
        }

        const deposits = await Deposit.find({
            owner: user._id
        })
        .sort({ createdAt: -1 })
        .lean();

        const withdraws = await Withdraw.find({
            owner: user._id
        })
        .sort({ createdAt: -1 })
        .lean();

        console.log("Deposits:", deposits.length);
        console.log("Withdrawals:", withdraws.length);

        res.render("transactions", {
            user,
            deposits,
            withdraws,
            messages: req.flash()
        });

    } catch (err) {

        console.error(err);

        req.flash("error", "Unable to load transaction history");

        res.redirect("/dashboard");

    }
};


module.exports.affiliatePage = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id).populate('affliates').lean();
    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect('/dashboard');
    }
    res.render('affiliate', { user, success: req.flash('success'), error: req.flash('error') });
  } catch (error) {
    console.error('Error in affiliatePage:', error);
    req.flash('error', 'Failed to load affiliate page');
    res.redirect('/dashboard');
  }
};

module.exports.affiliatePage_post = async (req, res) => {
  try {
    const { aff_plan_id, amount } = req.body;
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect(`/page/${userId}`);
    }

    // Define affiliate plans
    const plans = [
      { id: '3', type: 'affiliate tier bot', min: 100, max: 1000, growth: '500% Daily Growth', roi: '10550%', duration: '3 days' },
      { id: '4', type: 'affiliate tier bot niche', min: 2000, max: 10000, growth: '1000% Daily Growth', roi: '50000%', duration: '10 days' },
      { id: '5', type: 'affiliate tier bot ecommerce', min: 5000, max: 100000, growth: '5000% Daily Growth', roi: '5500%', duration: '31 days' }
    ];

    const plan = plans.find(p => p.id === aff_plan_id);
    if (!plan) {
      req.flash('error', 'Invalid affiliate plan');
      return res.redirect(`/page/${userId}`);
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum < plan.min || amountNum > plan.max) {
      req.flash('error', `Amount must be between $${plan.min.toFixed(2)} and $${plan.max.toFixed(2)}`);
      return res.redirect(`/page/${userId}`);
    }

    const availableBalance = parseFloat(user.available);
    if (availableBalance < amountNum) {
      req.flash('error', 'Insufficient available balance');
      return res.redirect(`/page/${userId}`);
    }

    // Deduct from available balance
    user.available = (availableBalance - amountNum).toFixed(2);
    await user.save();

    // Create affiliate record
    const affiliate = new Affliate({
      amount: amountNum.toFixed(2),
      type: plan.type,
      roi: plan.roi,
      duration: plan.duration,
      owner: [userId]
    });
    await affiliate.save();

    // Update user's affiliates
    user.affliates.push(affiliate._id);
    await user.save();

    req.flash('success', 'Affiliate plan purchased successfully');
    res.redirect(`/page/${userId}`);
  } catch (error) {
    console.error('Error in affiliatePage_post:', error);
    req.flash('error', 'Failed to purchase affiliate plan');
    res.redirect(`/page/${req.params.id}`);
  }
};

module.exports.getAffiliates = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('affliates').lean();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user.affliates || []);
  } catch (error) {
    console.error('Error in getAffiliates:', error);
    res.status(500).json({ error: 'Failed to fetch affiliates' });
  }
};

module.exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Error in getUser:', error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
};


module.exports.upgradePage = async (req, res) => {
    try {
      // const id = req.params.id
      //   const user = await User.findById(id);
        const wallet = await Wallet.findOne(); // Adjust query based on your Wallet model
        res.render('upgrade', {
            wallet
        });
    } catch (error) {
        console.error('Error in upgradePage:', error);
        res.status(500).send('Server error');
    }3
};


module.exports.upgradePage_post = async (req, res) => {
    try {
        const id = req.params.id;
        const { upgraderequest, paymentmethod, amount, narration } = req.body;
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Validate amount against user.available
        const availableBalance = parseFloat(user.available);
        const requestedAmount = parseFloat(amount);
        if (isNaN(requestedAmount) || requestedAmount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }
        if (requestedAmount > availableBalance) {
            return res.status(400).json({ error: `Insufficient balance. Available: €${availableBalance}` });
        }

        // Validate inputs
        if (!upgraderequest || !paymentmethod || !narration) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Upload proof of payment to Cloudinary
        let imageUrl = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: 'upgrade_proofs'
            });
            imageUrl = result.secure_url;
        } else {
            return res.status(400).json({ error: 'Proof of payment is required' });
        }

        // Create new upgrade request
        const upgrade = new Upgrade({
            upgraderequest,
            amount: requestedAmount.toString(),
            method: paymentmethod,
            status: 'pending',
            image: imageUrl,
            owner: user._id // Link to user
        });
        await upgrade.save();

        // Deduct the amount from user's available balance
        const newBalance = (availableBalance - requestedAmount).toFixed(2); // Ensure 2 decimal places
        user.available = newBalance.toString(); // Convert back to string as per schema

        // Link upgrade to user
        user.upgrades.push(upgrade._id);
        await user.save();

        res.status(200).json({ message: 'Upgrade request submitted successfully' });
    } catch (error) {
        console.error('Error in upgradePage_post:', error);
        res.status(500).json({ error: 'Failed to submit upgrade request' });
    }
};

module.exports.copyexpertPage = async (req, res) => {
  try {
   
    // Fetch only admin-created copy trades (owner: null)
    const copyTrades = await CopyTrade.find({ owner: null }).select(
      'traderName traderImage profitShare winRate'
    );

    res.render('copy-expert', {
      copyTrades
    });
  } catch (error) {
    console.error('Error in copyexpertPage:', error);
    res.redirect('/signin');
  }
};



module.exports.copyexpertPage_post = async (req, res) => {
  try {
    const { traderName, amount, duration, user_id } = req.body;

    // Validate input
    if (!traderName || !amount || !duration || !user_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Find user
    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Validate amount
    if (amount > user.available) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Find the original admin-created copy trade to get winRate and profitShare
    const originalTrade = await CopyTrade.findOne({ traderName, owner: null });
    if (!originalTrade) {
      return res.status(404).json({ error: 'Trader not found' });
    }

    // Create new copy trade for the user
    const copyTrade = new CopyTrade({
      traderName,
      amount,
      duration,
      startDate: new Date(),
      endDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000),
      winRate: originalTrade.winRate,
      profitShare: originalTrade.profitShare,
      currentProfit: 0,
      status: 'ongoing', // Ensure status is set to 'ongoing'
      owner: user_id // Link to the user
    });

    // Save the copy trade
    await copyTrade.save();

    // Add to user's copyTrades array
    user.copyTrades.push(copyTrade._id);
    user.available -= amount; // Deduct amount from available balance
    await user.save();

    res.status(200).json({ message: 'Copy trade started successfully' });
  } catch (error) {
    console.error('Error in copyexpertPage_post:', error);
    res.status(500).json({ error: 'Server error' });
  }
};


// module.exports.ongoingsCopyTrades = async (req, res) => {
//   try {
//     const userId = req.params.id; // Note: Consider using session-based authentication as recommended previously

//     // Find user and populate copyTrades
//     const user = await User.findById(userId).populate({
//       path: 'copyTrades',
//       select: 'traderName amount duration startDate endDate currentProfit status winRate' // Include winRate
//     });

//     if (!user) {
//       console.log(`User not found: ${userId}`);
//       return res.redirect('/signin');
//     }

//     console.log('User copyTrades:', user.copyTrades); // Debug log

//     // Calculate profit for each ongoing trade
//     const copyTrades = user.copyTrades.map(trade => {
//       const daysPassed = Math.floor((new Date() - trade.startDate) / (1000 * 60 * 60 * 24));
//       const dailyProfitRate = 1.2;
//       // Validate winRate; use 0 as fallback if undefined or invalid
//       const winRate = typeof trade.winRate === 'number' && !isNaN(trade.winRate) && trade.winRate >= 0 && trade.winRate <= 100 ? trade.winRate : 0;
//       const currentProfit = (trade.amount * Math.pow(dailyProfitRate, daysPassed) * (winRate / 100)).toFixed(2);

//       // Only update currentProfit if it's a valid number
//       if (!isNaN(currentProfit)) {
//         trade.currentProfit = Number(currentProfit); // Ensure it's a number
//       } else {
//         console.warn(`Invalid currentProfit for trade ${trade._id}: ${currentProfit}`);
//         trade.currentProfit = trade.currentProfit || 0; // Fallback to current value or 0
//       }

//       return {
//         _id: trade._id,
//         traderName: trade.traderName,
//         amount: trade.amount,
//         duration: trade.duration,
//         startDate: trade.startDate,
//         endDate: trade.endDate,
//         currentProfit: trade.currentProfit,
//         status: trade.status,
//         winRate: winRate // Include for debugging
//       };
//     });

//     // Save updated trades
//     await Promise.all(user.copyTrades.map(trade => trade.save().catch(err => {
//       console.error(`Failed to save trade ${trade._id}:`, err);
//       return null; // Prevent crash
//     })));

//     // Debug log for rendered data
//     console.log('Rendering copyTrades:', copyTrades);

//     // Render the template
//     res.render('ongoing-copy-trades', {
//       user: {
//         _id: user._id,
//         fullname: user.fullname,
//         isVerified: user.isVerified
//       },
//       copyTrades
//     });
//   } catch (error) {
//     console.error('Error in ongoingCopyTrades:', error);
//     res.redirect('/signin');
//   }
// };

module.exports.ongoingsCopyTrades = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).populate({
      path: 'copyTrades',
      select: 'traderName amount duration startDate endDate currentProfit status winRate'
    });

    if (!user) {
      console.log(`User not found: ${userId}`);
      return res.redirect('/signin');
    }

    // Calculate / update profit
    const copyTrades = user.copyTrades.map(trade => {
      // Skip profit recalculation for completed or cancelled trades
      if (trade.status === 'completed' || trade.status === 'cancelled') {
        return {
          _id: trade._id,
          traderName: trade.traderName,
          amount: trade.amount,
          duration: trade.duration,
          startDate: trade.startDate,
          endDate: trade.endDate,
          currentProfit: trade.currentProfit || 0,
          status: trade.status,
          winRate: trade.winRate || 0
        };
      }

      // Calculate for ongoing trades
      const daysPassed = Math.floor((new Date() - trade.startDate) / (1000 * 60 * 60 * 24));
      const dailyProfitRate = 1.2;
      const winRate = typeof trade.winRate === 'number' && !isNaN(trade.winRate) ? trade.winRate : 0;

      let currentProfit = (trade.amount * Math.pow(dailyProfitRate, daysPassed) * (winRate / 100)).toFixed(2);

      if (isNaN(currentProfit)) {
        currentProfit = trade.currentProfit || 0;
      }

      trade.currentProfit = Number(currentProfit);

      return {
        _id: trade._id,
        traderName: trade.traderName,
        amount: trade.amount,
        duration: trade.duration,
        startDate: trade.startDate,
        endDate: trade.endDate,
        currentProfit: trade.currentProfit,
        status: trade.status,
        winRate: winRate
      };
    });

    // Save only ongoing trades' updated profit
    await Promise.all(
      user.copyTrades
        .filter(trade => trade.status === 'ongoing')
        .map(trade => trade.save().catch(err => {
          console.error(`Failed to save trade ${trade._id}:`, err);
          return null;
        }))
    );

    res.render('ongoing-copy-trades', {
      user: {
        _id: user._id,
        fullname: user.fullname,
        isVerified: user.isVerified
      },
      copyTrades
    });

  } catch (error) {
    console.error('Error in ongoingCopyTrades:', error);
    res.redirect('/signin');
  }
};


module.exports.signaltPage = async (req, res) => {
    try {
        const wallet = await Wallet.findOne(); // Adjust query based on your Wallet model logic
        res.render("signal", { wallet });
    } catch (error) {
        console.error('Error in signaltPage:', error);
        res.status(500).render('error', { message: 'Server error' });
    }
};

module.exports.signaltPage_post = async (req, res) => {
    try {
        const id = req.params.id;
        const { packagename, paymentmethod, amount, narration } = req.body;
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Validate amount against user.available
        const availableBalance = parseFloat(user.available);
        const requestedAmount = parseFloat(amount);
        if (isNaN(requestedAmount) || requestedAmount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }
        if (requestedAmount > availableBalance) {
            return res.status(400).json({ error: `Insufficient balance. Available: ${user.currency}${availableBalance}` });
        }

        // Validate inputs
        if (!packagename || !paymentmethod || !narration) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Upload proof of payment to Cloudinary
        let imageUrl = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: 'signal_proofs'
            });
            imageUrl = result.secure_url;

            // Delete the local file after successful upload
            try {
                await fsPromises.unlink(req.file.path);
            } catch (unlinkError) {
                console.error('Error deleting local file:', unlinkError);
                // Continue execution even if file deletion fails
            }
        } else {
            return res.status(400).json({ error: 'Proof of payment is required' });
        }

        // Create new signal request
        const signal = new Signal({
            packagename,
            amount: requestedAmount.toString(),
            method: paymentmethod,
            status: 'pending',
            image: imageUrl,
            narration,
            owner: user._id
        });
        await signal.save();

        // Deduct the amount from user's available balance
        const newBalance = (availableBalance - requestedAmount).toFixed(2);
        user.available = newBalance.toString();

        // Link signal to user
        user.signals.push(signal._id);
        await user.save();

        // Respond with success message for SweetAlert
        res.status(200).json({ message: 'Signal request submitted successfully', type: 'success' });
    } catch (error) {
        console.error('Error in signaltPage_post:', error);
        // Delete the local file if upload fails
        if (req.file && req.file.path) {
            try {
                await fsPromises.unlink(req.file.path);
            } catch (unlinkError) {
                console.error('Error deleting local file in catch block:', unlinkError);
            }
        }
        res.status(500).json({ error: 'Failed to submit signal request', type: 'error' });
    }
};

module.exports.tradingPage = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id).populate('livetrades');
    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect('/dashboard');
    }
    res.render('trading-live', { user, livetrades: user.livetrades });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading trading page');
    res.redirect('/dashboard');
  }
};

module.exports.trading_post = async (req, res) => {
  try {
    const id = req.params.id;
    const { trading_type, currency_pair, lot_size, entry_price, stop_loss, take_profit, trading_action } = req.body;
    const user = await User.findById(id);

    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect(`/trading-live/${id}`);
    }

    // Balance check using user.available
    const availableBalance = parseFloat(user.available);
    const lotSize = parseFloat(lot_size);
    const entryPrice = parseFloat(entry_price);

    // Example: Assume 1 lot requires a certain amount (e.g., $1000)
    const requiredBalance = lotSize * 1000; // Adjust this based on your logic
    if (isNaN(availableBalance) || isNaN(lotSize) || isNaN(entryPrice)) {
      req.flash('error', 'Invalid input values');
      return res.redirect(`/trading-live/${id}`);
    }

    if (availableBalance < requiredBalance) {
      req.flash('error', 'Insufficient balance to execute this trade');
      return res.redirect(`/trading-live/${id}`);
    }

    // Create new live trade
    const livetrade = new Livetrading({
      type: trading_type,
      currencypair: currency_pair,
      lotsize: lot_size,
      entryPrice: entry_price,
      stopLoss: stop_loss,
      takeProfit: take_profit,
      action: trading_action,
      owner: user._id,
      status: 'Open',
    });

    await livetrade.save();

    // Update user's livetrades
    user.livetrades.push(livetrade._id);
    await user.save();

    req.flash('success', 'Trade executed successfully');
    res.redirect(`/trading-live/${id}`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error executing trade');
    res.redirect(`/trading-live/${req.params.id}`);
  }
};

// Close a live trade
module.exports.closeTrade = async (req, res) => {
  try {
    // Fetch the authenticated user first
    const id = req.params.id
    const user = await User.findById(id);
    if (!user) {
      req.flash('error', 'User not found or not authenticated');
      return res.redirect('/dashboard');
    }

    const tradeId = req.params.id;
    const livetrade = await Livetrading.findById(tradeId);

    if (!livetrade) {
      req.flash('error', 'Trade not found');
      return res.redirect(`/trading-live/${id}`);
    }

    // Check if trade belongs to user
    if (livetrade.owner.toString() !== user._id.toString()) {
      req.flash('error', 'Unauthorized action');
      return res.redirect(`/trading-live/${id}`);
    }

    // Update trade status to closed
    livetrade.status = 'Closed';
    await livetrade.save();

    req.flash('success', 'Trade closed successfully');
    res.redirect(`/trading-live/${id}`);
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error closing trade');
    res.redirect(`/trading-live/${ id || '/dashboard'}`);
  }
};


// Render stock trading page
module.exports.tradingStockPage = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('stocktrades').lean();
    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect('/dashboard');
    }
    res.render('trading-stock', { user, stocktrades: user.stocktrades, success: req.flash('success'), error: req.flash('error') });
  } catch (err) {
    console.error('Error in tradingStockPage:', err);
    req.flash('error', 'Error loading stock trading page');
    res.redirect('/dashboard');
  }
};

module.exports.tradingStockPage_post = async (req, res) => {
  try {
    const id = req.params.id;
    console.log('Request body:', req.body); // Debug log

    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const { stock_ticker, amount, trading_action } = req.body;

    if (!stock_ticker || !amount || !trading_action) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const tradeAmount = parseFloat(amount);
    if (isNaN(tradeAmount) || tradeAmount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const availableBalance = parseFloat(user.available);
    if (trading_action === 'BUY' && availableBalance < tradeAmount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const newTrade = new stockTrade({
      type: stock_ticker,
      amount: tradeAmount,
      action: trading_action,
      status: 'pending',
      owner: user._id,
    });

    await newTrade.save();
    user.stocktrades.push(newTrade._id);
    if (trading_action === 'BUY') {
      user.available = (availableBalance - tradeAmount).toFixed(2);
    }
    await user.save();

    res.status(200).json({ success: 'Stock trade created successfully' });
  } catch (err) {
    console.error('Error in tradingStockPage_post:', err);
    res.status(500).json({ error: 'Error creating stock trade' });
  }
};

module.exports.closeStockTrade = async (req, res) => {
  try {
    const userId = req.params.id; // Use req.params.id as requested
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    const tradeId = req.params.tradeId;
    const trade = await stockTrade.findById(tradeId);
    if (!trade) {
      return res.status(404).json({ error: 'Trade not found' });
    }

    if (trade.owner.toString() !== user._id.toString()) {
      return res.status(403).json({ error: 'Unauthorized action' });
    }

    trade.status = 'closed';
    await trade.save();

    res.status(200).json({ success: 'Trade closed successfully' });
  } catch (err) {
    console.error('Error in closeStockTrade:', err);
    res.status(500).json({ error: 'Error closing trade' });
  }
};

module.exports.getStockTrades = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('stocktrades').lean();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user.stocktrades || []);
  } catch (error) {
    console.error('Error in getStockTrades:', error);
    res.status(500).json({ error: 'Failed to fetch stock trades' });
  }
};

module.exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Error in getUser:', error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
};

module.exports.cryptoPage = (req, res) => {
  res.render("crypto");
};

module.exports.editProfilePage = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).lean();
    if (!user) {
      req.flash('error', 'Unauthorized or user not found');
      return res.redirect('/dashboard');
    }
    res.render('edit', { user, messages: req.flash() });
  } catch (err) {
    console.error('Error in editProfilePage:', err);
    req.flash('error', 'Error loading profile page');
    res.redirect('/dashboard');
  }
};

module.exports.editProfilePage_post = async (req, res) => {
  try {
    const userId = req.params.id; // Fetch user ID from req.params.id
    if (req.params.id !== userId) {
      req.flash('error', 'Unauthorized action');
      return res.redirect('/dashboard');
    }

    const user = await User.findById(userId);
    if (!user) {
      req.flash('error', 'User not found');
      return res.redirect('/dashboard');
    }

    if (req.body.updatePI) {
      const {
        fullname,
        username,
        city,
        gender,
        dob,
        marital_status,
        age,
        country,
        state,
        home_address,
      } = req.body;

      if (!fullname?.trim() || !username?.trim() || !city?.trim() || !gender?.trim() || !dob?.trim() || !marital_status?.trim() || !age?.trim() || !country?.trim() || !state?.trim() || !home_address?.trim()) {
        req.flash('error', 'All fields are required');
        return res.redirect(`/edit/${userId}`);
      }

      const existingUser = await User.findOne({ $or: [{ username }, { email: user.email }], _id: { $ne: userId } });
      if (existingUser) {
        req.flash('error', existingUser.username === username ? 'Username already exists' : 'Email already exists');
        return res.redirect(`/edit/${userId}`);
      }

      let imageUrl = user.image;
      if (req.file) {
        try {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'profile_images',
            resource_type: 'image',
          });
          imageUrl = result.secure_url;
          await fs.unlink(req.file.path);
        } catch (err) {
          console.error('Cloudinary upload error:', err);
          await fs.unlink(req.file.path).catch(unlinkErr => console.error('Error deleting local file:', unlinkErr));
          req.flash('error', 'Error uploading profile image');
          return res.redirect(`/edit/${userId}`);
        }
      }

      user.fullname = fullname;
      user.username = username;
      user.city = city;
      user.gender = gender;
      user.dob = dob;
      user.marital_status = marital_status;
      user.age = age;
      user.country = country;
      user.state = state;
      user.address = home_address;
      user.image = imageUrl;

      await user.save();
      req.flash('success', 'Personal information updated successfully');
      res.redirect(`/edit/${userId}`);
    } else if (req.body.changepassword) {
      const { current_password, new_password, verify_password } = req.body;

      if (!current_password?.trim() || !new_password?.trim() || !verify_password?.trim()) {
        req.flash('error', 'All password fields are required');
        return res.redirect(`/edit/${userId}`);
      }

      // Direct string comparison for passwords (no bcrypt)
      if (current_password !== user.password) {
        req.flash('error', 'Current password is incorrect');
        return res.redirect(`/edit/${userId}`);
      }

      if (new_password !== verify_password) {
        req.flash('error', 'New passwords do not match');
        return res.redirect(`/edit/${userId}`);
      }

      if (new_password.length < 6) {
        req.flash('error', 'New password must be at least 6 characters');
        return res.redirect(`/edit/${userId}`);
      }

      user.password = new_password; // Store password as plain text
      await user.save();
      req.flash('success', 'Password updated successfully');
      res.redirect(`/edit/${userId}`);
    } else if (req.body.updatedcontact) {
      const { phone, email, url } = req.body;

      if (!phone?.trim() || !email?.trim()) {
        req.flash('error', 'Phone and email are required');
        return res.redirect(`/edit/${userId}`);
      }

      if (!validator.isEmail(email)) {
        req.flash('error', 'Invalid email format');
        return res.redirect(`/edit/${userId}`);
      }

      const existingUser = await User.findOne({ email, _id: { $ne: userId } });
      if (existingUser) {
        req.flash('error', 'Email already exists');
        return res.redirect(`/edit/${userId}`);
      }

      user.tel = phone;
      user.email = email;
      user.url = url || '';
      await user.save();
      req.flash('success', 'Contact information updated successfully');
      res.redirect(`/edit/${userId}`);
    } else if (req.body.updateemail) {
      const { emailnotification, smsnotification, email_notifications, escalate_emails } = req.body;

      const emailNotificationsArray = Array.isArray(email_notifications) ? email_notifications : email_notifications ? [email_notifications] : [];
      const escalateEmailsArray = Array.isArray(escalate_emails) ? escalate_emails : escalate_emails ? [escalate_emails] : [];

      user.emailnotification = emailnotification === 'on';
      user.smsnotification = smsnotification === 'on';
      user.email_notifications = emailNotificationsArray;
      user.escalate_emails = escalateEmailsArray;

      await user.save();
      req.flash('success', 'Notification settings updated successfully');
      res.redirect(`/edit/${userId}`);
    } else {
      req.flash('error', 'Invalid form submission');
      res.redirect(`/edit/${userId}`);
    }
  } catch (err) {
    console.error('Error in editProfilePage_post:', err);
    if (req.file && req.file.path) {
      await fs.unlink(req.file.path).catch(unlinkErr => console.error('Error deleting local file:', unlinkErr));
    }
    req.flash('error', 'Error updating profile');
    res.redirect(`/edit/${userId || '/dashboard'}`);
  }
};

// module.exports.transactionsPage = (req, res) => {
//   res.render("transactions");
// };

module.exports.logout_get = (req, res) => {
  res.cookie('jwt', '', { maxAge: 1 });
  res.redirect('/');
};
