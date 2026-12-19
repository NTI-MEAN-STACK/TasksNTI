// # Mongo day2 task1

// # 🚀 MongoDB Aggregation Exercises

// ---

// ## 🟢 Level 1

// ### ▶️ Exercise 1

// > Get products with price > 100 and not deleted
// > 
db.products.aggregate([
  {
    $match: {
      price: { $gt: 100 },
      isDeleted: false,
    },
  },
]);

// ---

// ### ▶️ Exercise 2

// > Count products per category
// > 
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      totalProducts: {
        $sum: 1,
      },
    },
  },
]);
// ---

// ### ▶️ Exercise 3

// > Average price per category
// > 
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      averagePrice: {
        $avg: "$price",
      },
    },
  },
]);
// ---

// ### ▶️ Exercise 4

// > Cheapest product
// > 
db.products.aggregate([
  {
    $sort: {
      price: 1,
    },
  },
  {
    $limit: 1,
  },
]);
// ---

// ## 🟡 Level 2

// ### ▶️ Exercise 5

// > Most expensive product per category
// > 
db.products.aggregate([
  {
    $sort: {
      price: -1,
    },
  },
  {
    $group: {
      _id: "$category",
      mostExpensiveProduct: {
        $first: "$$ROOT",
      },
    },
  },
]);
// ---

// ### ▶️ Exercise 6

// > Top 3 expensive products
// > 
db.products.aggregate([
  {
    $sort: {
      price: -1,
    },
  },
  {
    $limit: 3,
  },
]);
// ---

// ### ▶️ Exercise 7

// > Pagination (page=2, limit=5)
// > 
db.products.aggregate([
  {
    $sort: {
      _id: 1,
    },
  },
  {
    $skip: 5,
  },
  {
    $limit: 5,
  },
]);
// ---

// ### ▶️ Exercise 8

// > Show name + price only
// > 
db.products.aggregate([
  {
    $project: {
      _id: 0,
      name: 1,
      price: 1,
    },
  },
]);
// ---

// ## 🔵 Level 3

// ### ▶️ Exercise 9

// > count + avg + min + max
// > 
db.products.aggregate([
  {
    $group: {
      _id: null,

      totalProducts: {
        $sum: 1,
      },

      averagePrice: {
        $avg: "$price",
      },

      minPrice: {
        $min: "$price",
      },

      maxPrice: {
        $max: "$price",
      },
    },
  },
  {
    $project: {
      _id: 0,
      totalProducts: 1,
      averagePrice: 1,
      minPrice: 1,
      maxPrice: 1,
    },
  },
]);
// ---

// ### ▶️ Exercise 10

// > stats + highest product
// > 
db.products.aggregate([
  {
    $facet: {
      stats: [
        {
          $group: {
            _id: null,
            totalProducts: {
              $sum: 1,
            },
            averagePrice: {
              $avg: "$price",
            },
            minPrice: {
              $min: "$price",
            },
            maxPrice: {
              $max: "$price",
            },
          },
        },
        {
          $project: {
            _id: 0,
          },
        },
      ],

      highestProduct: [
        {
          $sort: {
            price: -1,
          },
        },
        {
          $limit: 1,
        },
        {
          $project: {
            _id: 0,
            name: 1,
            price: 1,
            category: 1,
          },
        },
      ],
    },
  },
]);
// ---

// ### ▶️ Exercise 11

// > categories with count > 5
// > 
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      totalProducts: {
        $sum: 1,
      },
    },
  },
  {
    $match: {
      totalProducts: {
        $gt: 5,
      },
    },
  },
]);
// ---

// ### ▶️ Exercise 12

// > sort by price desc then name asc
// > 
db.products.aggregate([
  {
    $sort: {
      price: -1,
      name: 1,
    },
  },
]);
// ---

// ## 🔴 Level 4

// ### ▶️ Exercise 13

// > most expensive per category (name + price)
// > 
db.products.aggregate([
  {
    $sort: {
      price: -1,
    },
  },
  {
    $group: {
      _id: "$category",
      product: {
        $first: "$$ROOT",
      },
    },
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      name: "$product.name",
      price: "$product.price",
    },
  },
]);
// ---

// ### ▶️ Exercise 14

// > category with highest avg price
// > 
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      averagePrice: {
        $avg: "$price",
      },
    },
  },
  {
    $sort: {
      averagePrice: -1,
    },
  },
  {
    $limit: 1,
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      averagePrice: 1,
    },
  },
  // {
  //   $replaceRoot: {
  //     newRoot: {
  //       //to print category first then averagePrice
  //       category: "$_id",
  //       averagePrice: "$averagePrice"
  //     }
  //   }
  // }
]);
// ---

// ### ▶️ Exercise 15

// > stats + topProducts + cheapProducts
// >
db.products.aggregate([
  {
    $facet: {
      stats: [
        {
          $group: {
            _id: null,
            totalProducts: {
              $sum: 1,
            },
            averagePrice: {
              $avg: "$price",
            },
            minPrice: {
              $min: "$price",
            },
            maxPrice: {
              $max: "$price",
            },
          },
        },
        {
          $project: {
            _id: 0,
          },
        },
      ],

      topProducts: [
        {
          $sort: {
            price: -1,
          },
        },
        {
          $limit: 3,
        },
        {
          $project: {
            _id: 0,
            name: 1,
            price: 1,
            category: 1,
          },
        },
      ],

      cheapProducts: [
        {
          $sort: {
            price: 1,
          },
        },
        {
          $limit: 3,
        },
        {
          $project: {
            _id: 0,
            name: 1,
            price: 1,
            category: 1,
          },
        },
      ],
    },
  },
]);

