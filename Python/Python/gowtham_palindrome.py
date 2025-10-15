# gowtham_palindrome.py
# Checks whether a given number is a palindrome

def is_palindrome(num):
    return str(num) == str(num)[::-1]

if __name__ == "__main__":
    number = int(input("Enter a number: "))
    if is_palindrome(number):
        print(f"{number} is a palindrome ✅")
    else:
        print(f"{number} is not a palindrome ❌")
