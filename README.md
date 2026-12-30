# 👟 Shoe Store

An online store for shoes, where customers can browse by category, pick their size and colour, and place an order.

This is my first GitHub project.

> **Status: planning.** There is no application code in this repository yet. The features below are what I plan to build, and I will tick them off as they are finished.

## Planned features

### For customers

- [ ] Home page with featured shoes and new arrivals
- [ ] Browse by category: men, women, kids, sports, casual and formal
- [ ] Search by name or brand
- [ ] Filter by size, colour, brand and price
- [ ] Product page with photos, description, price and a size guide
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

Not decided yet. This section will list the language, framework and database once they are chosen.

## Getting started

Download the project:

```bash
git clone https://github.com/skillmentor-trainer/ecommerce-store.git
cd ecommerce-store
```

There is nothing to install or run yet. Setup steps will be added here with the first working version.

## Roadmap

1. Choose the tech stack and set up the project
2. Build the product list and product pages
3. Add search and filters
4. Add the cart and checkout
5. Add customer accounts and order history
6. Add the store owner's pages
7. Test and publish the store online

## Contributing

Ideas and bug reports are welcome. Please [open an issue](https://github.com/skillmentor-trainer/ecommerce-store/issues).
