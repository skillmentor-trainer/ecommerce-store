# 👟 Shoe Store

An online store for shoes, where customers can browse by category, pick their size and colour, and place an order.

This is my first GitHub project.

> **Status: early.** The landing page is built and uses sample shoes, prices and stock. Customers can't order yet. The list below shows what is done and what is planned.

## Features

### For customers

- [x] Landing page that works on phones, tablets and computers
- [x] Browse by category: men, women, kids, sports, casual and formal
- [x] Pick a size and see only the shoes in stock in that size
- [x] Size guide that turns foot length into an EU size
- [ ] Contact us page: the page and form are built, but it still needs the real contact details and a form service
- [ ] Search by name or brand
- [ ] Filter by colour, brand and price
- [ ] Product page with photos, description and price
- [ ] Stock shown for each size, so sold-out sizes can't be ordered
- [ ] Shopping cart: add, remove and change quantity
- [ ] Checkout with delivery details and an order summary
- [ ] Account with sign up, log in and order history

### For the store owner

- [ ] Add, edit and remove shoes
- [ ] Update stock for each size and colour
- [ ] View orders and update their status

## How shoes are organised

The same shoe is sold in many sizes and colours, and each combination has its own stock. The plan is to store them like this:

| Item | What it holds | Example |
| --- | --- | --- |
| **Product** | Name, brand, category, description, price | Classic Runner, Sports |
| **Variant** | One size and colour of a product, with its stock | Size 42, Black, 8 in stock |
| **Cart item** | A variant and a quantity | Size 42, Black × 1 |
| **Order** | Customer, delivery address, items, total, status | 2 items, Shipped |

## Tech stack

The landing page is plain HTML, CSS and JavaScript, with no framework. Its fonts load from Google Fonts.

| File | What it holds |
| --- | --- |
| `index.html` | The landing page and its text |
| `contact.html` | The Contact us page and its text |
| `styles.css` | Colours, fonts and layout |
| `script.js` | The shoes, the currency, the drawings and the filters |
| `contact.js` | The contact details, the form service address and the message form |

The server and database for orders and accounts are not decided yet.

## Getting started

Download the project:

```bash
git clone https://github.com/skillmentor-trainer/ecommerce-store.git
cd ecommerce-store
```

Then open `index.html` in your browser. There is nothing to install.

To change the shoes, prices or stock, edit the `SHOES` list at the top of `script.js`.

To show the store's contact details and turn on the message form, fill in `CONTACT` and `FORM_URL` at the top of `contact.js`. These are public, so use the store's details, not personal ones.

## Roadmap

1. Replace the sample shoes with the real range
2. Choose the server and database
3. Build the product pages, search and the remaining filters
4. Add the cart and checkout
5. Add customer accounts and order history
6. Add the store owner's pages
7. Test and publish the store online

## Contributing

Ideas and bug reports are welcome. Please [open an issue](https://github.com/skillmentor-trainer/ecommerce-store/issues).
