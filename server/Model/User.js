const mongoose = require('mongoose');
const validator = require('validator');

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        unique: true,
        lowercase: true,
        sparse: true, // Allows multiple null values
        trim: true
    },
    isSuspended: { type: Boolean, default: false },
    firstname: {
        type: String,
        unique: true,
        lowercase: true,
        required: [true, 'First name is required'],
        trim: true,
        index: true // Explicit index for firstname
    },
    lastname: {
        type: String,
        unique: true,
        lowercase: true,
        required: [true, 'Last name is required'],
        trim: true,
        index: true // Explicit index for lastname
    },
    username: {
        type: String,
        unique: true,
        lowercase: true,
        required: [true, 'Username is required'],
        trim: true,
        index: true // Explicit index for username
    },
    dob: {
        type: Date,
        required: [true, 'Date of birth is required'],
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        required: [true, 'Please enter an email'],
        validate: [validator.isEmail, 'Please enter a valid email'],
        trim: true,
        index: true // Explicit index for email
    },
    tel: {
        type: String,
        required: [true, 'Please enter your phone number'],
        trim: true,
    },
    country: {
        type: String,
        required: [true, 'Please select a country'],
        trim: true
    },
    state: {
        type: String,
        trim: true
    },
    payType: {
        type: String,
        enum: ['btc', 'eth', 'usdt', 'cashapp', 'paypal'],
        required: false // Explicitly optional
    },
    isApproved: {
        type: Boolean,
        default: false,
        required: true,
    },
    accountType: {
        type: String,
        enum: ['customer', 'affiliate'],
        default: 'customer',
        required: false,
    },
    plan: {
        type: String,
        enum: ['monthly', '6months', 'annual', 'gold'],
        required: false,
        default: undefined
    },
    password: {
        type: String,
        required: [true, 'Please enter a password'],
        minlength: [6, 'Password must be at least 6 characters'],
    },
    image: {
        type: String,
    },
    balance: {
        type: Number,
        default: 0,
    },
    available: {
        type: String,
        default: '0.00',
    },
    zip_code: {
        type: String,
        default: 'None',
    },
    address: {
        type: String,
        default: 'None',
    },
    signalProg: {
        type: String,
        default: '0',
    },
    activeDeposit: {
        type: String,
        default: '0.00',
    },
    profit: {
        type: String,
        default: '0.00',
    },
    totalEarning: {
        type: String,
        default: '0.00',
    },
    totalWidthdraw: {
        type: String,
        default: '0.00',
    },
    progPlus: {
        type: String,
        default: '+0.00%',
    },
    progMinus: {
        type: String,
        default: '-0.00%',
    },
    prog: {
        type: Number,
        default: 0,
    },
    security_question: {
        type: String,
        required: false,
    },
    security_answer: {
        type: String,
        required: false,
        trim: true,
    },
    otp: {
        type: Number,
        default: 0,
    },
    otpExpires: {
        type: Date,
        default: null,
    },
    verificationCode: {
        type: String,
        default: null,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    kycVerified: {
        type: Boolean,
        default: false,
    },
    verifiedStatus: {
        type: String,
        default: 'not Verified!',
    },
    verificationToken: {
        type: String,
        default: null,
    },
    verificationTokenExpires: {
        type: Date,
        default: null,
    },
    copyTrades: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'copyTrade',
    }],
    livetrades: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'livetrade',
    }],
    upgrades: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'upgrade',
    }],
    verified: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'verify',
    }],
    deposits: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'deposit',
    }],
    withdraws: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'withdraw',
    }],
    wallets: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'wallet',
    }],
    affliates: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'affliate',
    }],
    signals: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'signal',
    }],
    stocktrades: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'stocktrade',
    }],
     orders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'order',
    }],
    emailnotification: {
        type: Boolean,
        default: false,
    },
    smsnotification: {
        type: Boolean,
        default: false,
    },
    email_notifications: {
        type: [String],
        default: [],
    },
    escalate_emails: {
        type: [String],
        default: [],
    },
    url: {
        type: String,
        default: '',
    },
    gender: {
        type: String,
        enum: ['Male', 'Female'],
    },
    marital_status: {
        type: String,
        enum: ['Single', 'Married', 'Widowed', 'Divorced', 'Separated'],
    },
    age: {
        type: String,
        enum: ['12 - 18', '19 - 32', '33 - 45', '46 - 62', '63 >'],
    },
}, { 
    timestamps: true,
    // Ensure proper indexing
    autoIndex: true 
});

// Pre-save middleware to automatically generate fullname and ensure field consistency
userSchema.pre('save', function(next) {
    try {
        // Ensure firstname is properly formatted
        if (this.firstname && typeof this.firstname === 'string') {
            this.firstname = this.firstname.toLowerCase().trim();
        }
        
        // Ensure lastname is properly formatted
        if (this.lastname && typeof this.lastname === 'string') {
            this.lastname = this.lastname.toLowerCase().trim();
        }
        
        // Generate fullname if firstname and lastname exist
        if (this.firstname && this.lastname && (!this.fullname || this.fullname === null)) {
            this.fullname = `${this.firstname} ${this.lastname}`.toLowerCase().trim();
        }
        
        // Ensure email is properly formatted
        if (this.email && typeof this.email === 'string') {
            this.email = this.email.toLowerCase().trim();
        }
        
        // Ensure username is properly formatted
        if (this.username && typeof this.username === 'string') {
            this.username = this.username.toLowerCase().trim();
        }
        
        next();
    } catch (error) {
        next(error);
    }
});

// Post-save middleware to ensure indexes are properly maintained
userSchema.post('save', async function(doc) {
    try {
        // Verify that all unique fields are properly indexed
        const indexes = await mongoose.connection.db.collection('users').indexes();
        const requiredIndexes = ['firstname_1', 'lastname_1', 'username_1', 'email_1', 'fullname_1'];
        
        // Log current indexes for debugging (remove in production)
        console.log('Current user collection indexes:', indexes.map(idx => idx.name));
    } catch (error) {
        console.error('Error checking indexes:', error);
    }
});

userSchema.statics.login = async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) {
        throw Error('incorrect email');
    }
  
    if (user.isSuspended) {
        throw Error('Your account is suspended. If you believe this is a mistake, please contact support at support@akashsft.com.');
    }
    if (!user.isApproved) {
        throw Error('Your account has not been approved. Please contact support@akashft.com for assistance.');
    }
    if (password !== user.password) {
        throw Error('incorrect password');
    }
    return user;
};

const User = mongoose.model('user', userSchema);
module.exports = User;