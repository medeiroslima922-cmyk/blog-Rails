Rails.application.routes.draw do
  get "home/index"
  resources :posts
  get "articles", to: "articles#index" 
  
  root "home#index"
end
