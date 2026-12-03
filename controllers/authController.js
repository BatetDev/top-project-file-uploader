import bcrypt from 'bcryptjs';
import passport from '../config/passport.js';
import prisma from '../db/prisma.js';

// Render sign-up form
export const getSignUp = (req, res) => {
  res.render('sign-up');
};

// Handle sign-up form submission
export const postSignUp = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    // 10 is the salt rounds: determines how computationally heavy the has is
    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    res.redirect('/log-in');
  } catch (err) {
    // P2002 is Prisma's error code for unique constraint violation (email already exists)
    if (err.code === 'P2002') {
      return res.render('sign-up', { error: 'Email already in user.' });
    }
    next(err);
  }
};

// Render login form
export const getLogIn = (req, res) => {
  res.render('log-in');
};

// Authenticate user credentials using Passport's local strategy
export const postLogIn = passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/log-in',
});

// Destroy session and log out
export const getLogOut = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
};
