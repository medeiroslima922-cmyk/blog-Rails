class Task < ApplicationRecord
  CATEGORIES = ["Trabalho", "Faculdade", "Casa", "Academia", "Pessoal"].freeze

  validates :title, presence: true
  validates :description, presence: true
  validates :category, inclusion: { in: CATEGORIES }
end
